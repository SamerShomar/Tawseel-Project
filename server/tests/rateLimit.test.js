import express from 'express'
import request from 'supertest'
import { createAuthLimiters } from '../src/middleware/rateLimit.js'

// A tiny app with the real limiters (switched on, unlike the rest of the test suite) and small limits.
function appWith(limits) {
  const app = express()
  app.use(express.json())
  app.post('/login', createAuthLimiters({ ...limits, skip: () => false }), (req, res) => res.json({ ok: true }))
  app.post('/verify', createAuthLimiters({ ...limits, skip: () => false }), (req, res) => res.json({ ok: true }))
  return app
}

const login = (app, email) => request(app).post('/login').send({ email, password: 'x' })

describe('auth rate limits', () => {
  test('one account gets a few tries, then is blocked', async () => {
    const app = appWith({ perAccount: 3, perAddress: 100 })
    for (let i = 0; i < 3; i++) expect((await login(app, 'sara@example.com')).status).toBe(200)
    expect((await login(app, 'sara@example.com')).status).toBe(429)
    // The same email typed differently is still the same account.
    expect((await login(app, ' SARA@example.com ')).status).toBe(429)
  })

  test('other people on the same address can still log in', async () => {
    const app = appWith({ perAccount: 3, perAddress: 100 })
    for (let i = 0; i < 4; i++) await login(app, 'sara@example.com')
    for (const email of ['a@example.com', 'b@example.com', 'c@example.com']) {
      expect((await login(app, email)).status).toBe(200)
    }
  })

  test('one address going through many accounts hits the address cap', async () => {
    const app = appWith({ perAccount: 3, perAddress: 5 })
    for (let i = 0; i < 5; i++) expect((await login(app, `user${i}@example.com`)).status).toBe(200)
    expect((await login(app, 'another@example.com')).status).toBe(429)
  })

  test('links count per token, so many people can verify from one address', async () => {
    const app = appWith({ perAccount: 2, perAddress: 100 })
    for (let i = 0; i < 6; i++) {
      expect((await request(app).post('/verify').send({ token: `token-${i}` })).status).toBe(200)
    }
    await request(app).post('/verify').send({ token: 'same' })
    await request(app).post('/verify').send({ token: 'same' })
    expect((await request(app).post('/verify').send({ token: 'same' })).status).toBe(429)
  })
})
