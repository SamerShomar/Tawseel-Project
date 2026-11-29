import jwt from 'jsonwebtoken'
import { config } from '../config.js'

/**
 * Who is on the site right now, kept in memory only (nothing is written to the database, no IP is stored).
 * Every open tab sends a heartbeat about once a minute with a random visitor id (one per browser, so several
 * tabs count once); a visitor counts as online until two minutes after their last heartbeat, or until their tab
 * says it is leaving. The count starts from zero when the server restarts.
 */
export const ONLINE_FOR = 2 * 60 * 1000
const MAX_VISITORS = 100_000 // a safety cap against a flood of made-up ids
const visitors = new Map() // id → { at, role }

/** The role from the request's login token, without a database lookup; visitors without one are guests. */
function roleOf(req) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return 'GUEST'
  try {
    return jwt.verify(header.slice(7), config.jwtSecret).role || 'GUEST'
  } catch {
    return 'GUEST'
  }
}

export function heartbeat(req, id, { leaving = false, now = Date.now() } = {}) {
  if (leaving) return void visitors.delete(id)
  if (!visitors.has(id) && visitors.size >= MAX_VISITORS) return
  visitors.set(id, { at: now, role: roleOf(req) })
}

/** How many are online, in total and by kind of account (forgets visitors gone quiet). */
export function onlineNow(now = Date.now()) {
  const counts = { total: 0, GUEST: 0, CUSTOMER: 0, RESTAURANT_OWNER: 0, DRIVER: 0, ADMIN: 0 }
  for (const [id, v] of visitors) {
    if (now - v.at > ONLINE_FOR) {
      visitors.delete(id)
      continue
    }
    counts.total++
    counts[v.role] = (counts[v.role] || 0) + 1
  }
  return counts
}

/** For tests. */
export const resetPresence = () => visitors.clear()
