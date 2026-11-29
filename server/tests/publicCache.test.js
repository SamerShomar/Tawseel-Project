import express from 'express'
import request from 'supertest'
import { createPublicCache } from '../src/lib/publicCache.js'

// A tiny app with one cached page; `calls` counts how often the "database" was asked.
function setup({ ttl = 10_000, delay = 0, status = 200 } = {}) {
  const cache = createPublicCache({ ttl, enabled: true })
  const state = { calls: 0, value: 'v1' }
  const app = express()
  app.get('/page', cache.middleware, async (req, res) => {
    state.calls++
    const value = state.value
    if (delay) await new Promise((r) => setTimeout(r, delay))
    res.status(status).json({ value })
  })
  return { app, cache, state }
}

describe('public cache', () => {
  test('the second request is answered from memory', async () => {
    const { app, state } = setup()
    const a = await request(app).get('/page')
    const b = await request(app).get('/page')
    expect(a.headers['x-cache']).toBe('MISS')
    expect(b.headers['x-cache']).toBe('HIT')
    expect(b.body).toEqual({ value: 'v1' })
    expect(state.calls).toBe(1)
  })

  test('many requests at once ask the database only once', async () => {
    const { app, state } = setup({ delay: 50 })
    const answers = await Promise.all(Array.from({ length: 20 }, () => request(app).get('/page')))
    expect(answers.every((r) => r.status === 200 && r.body.value === 'v1')).toBe(true)
    expect(state.calls).toBe(1)
  })

  test('clearing shows a change right away', async () => {
    const { app, cache, state } = setup()
    await request(app).get('/page')
    state.value = 'v2'
    cache.clear()
    const r = await request(app).get('/page')
    expect(r.body).toEqual({ value: 'v2' })
    expect(r.headers['x-cache']).toBe('MISS')
  })

  test('a change made while a page is being fetched is not hidden by the old answer', async () => {
    const { app, cache, state } = setup({ delay: 50 })
    const slow = request(app).get('/page') // reads v1, answers 50ms later
    await new Promise((r) => setTimeout(r, 10))
    state.value = 'v2'
    cache.clear()
    await slow
    const r = await request(app).get('/page')
    expect(r.body).toEqual({ value: 'v2' })
  })

  test('errors and "not found" are not stored', async () => {
    const { app, state } = setup({ status: 404 })
    await request(app).get('/page')
    await request(app).get('/page')
    expect(state.calls).toBe(2)
  })

  test('entries expire', async () => {
    const { app, state } = setup({ ttl: 30 })
    await request(app).get('/page')
    await new Promise((r) => setTimeout(r, 50))
    await request(app).get('/page')
    expect(state.calls).toBe(2)
  })
})
