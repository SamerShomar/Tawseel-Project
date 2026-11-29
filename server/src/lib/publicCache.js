/**
 * A short in-memory cache for the public restaurant pages (the list, the categories, one restaurant's menu).
 * They are the same for everyone and read far more often than they change, so most requests are answered from
 * memory instead of waiting for one of the few database connections.
 *
 *  - Entries live for a few seconds, and every write that can change these pages clears them right away
 *    (see `clearOnWrite` in app.js), so an owner's edit shows up immediately.
 *  - When an entry is missing, only the first request goes to the database; requests for the same page that
 *    arrive meanwhile wait for its answer instead of all querying at once.
 *  - A write that lands while a page is being fetched discards that answer, so it can never cache the old data.
 */
export function createPublicCache({ ttl = 10_000, maxEntries = 500, enabled = process.env.NODE_ENV !== 'test' } = {}) {
  const store = new Map() // url → { body, at }
  const inflight = new Map() // url → Promise<body | null>
  let generation = 0 // bumped by clear(); an answer fetched before a clear is not kept

  const send = (res, body) => res.type('application/json').set('X-Cache', 'HIT').send(body)

  const put = (key, body) => {
    store.delete(key)
    store.set(key, { body, at: Date.now() })
    if (store.size > maxEntries) store.delete(store.keys().next().value) // drop the oldest
  }

  function middleware(req, res, next) {
    if (!enabled || req.method !== 'GET') return next()
    const key = req.originalUrl

    const hit = store.get(key)
    if (hit && Date.now() - hit.at < ttl) return send(res, hit.body)

    const pending = inflight.get(key)
    if (pending) return pending.then((body) => (body == null ? next() : send(res, body)))

    let settle
    inflight.set(key, new Promise((resolve) => (settle = resolve)))
    const startedAt = generation
    let settled = false
    const finish = (body) => {
      if (settled) return
      settled = true
      inflight.delete(key)
      settle(body)
    }

    const json = res.json.bind(res)
    res.json = (data) => {
      if (res.statusCode !== 200) {
        finish(null) // errors and "not found" are not shared
        return json(data)
      }
      const body = JSON.stringify(data)
      const fresh = startedAt === generation
      if (fresh) put(key, body)
      finish(fresh ? body : null)
      return res.type('application/json').set('X-Cache', 'MISS').send(body)
    }
    res.on('close', () => finish(null)) // the request ended without an answer (error, client left)
    next()
  }

  function clear() {
    generation++
    store.clear()
  }

  return { middleware, clear }
}

export const publicCache = createPublicCache()
