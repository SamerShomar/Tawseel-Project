import { ensureAdmin } from '../src/lib/ensureAdmin.js'
import { ONLINE_FOR, onlineNow, resetPresence } from '../src/lib/presence.js'
import { api, auth, prisma, registerUser, resetDb } from './helpers.js'

let admin
let customer

beforeEach(async () => {
  await resetDb()
  resetPresence()
  await ensureAdmin(prisma, { email: 'admin@test.com', password: 'adminpass123' })
  admin = (await api().post('/api/auth/login').send({ email: 'admin@test.com', password: 'adminpass123' })).body
  customer = await registerUser()
})
afterAll(() => prisma.$disconnect())

const id = (n) => `visitor-${String(n).padStart(12, '0')}`
const beat = (body, token) => {
  const req = api().post('/api/presence').send(body)
  return token ? req.set(auth(token)) : req
}

describe('POST /api/presence', () => {
  test('counts each browser once, by kind of account', async () => {
    expect((await beat({ id: id(1) })).status).toBe(204)
    await beat({ id: id(1) }) // a second tab of the same browser
    await beat({ id: id(2) })
    await beat({ id: id(3) }, customer.token)

    const stats = await api().get('/api/admin/stats').set(auth(admin.token))
    expect(stats.body.online).toMatchObject({ total: 3, GUEST: 2, CUSTOMER: 1 })
  })

  test('a tab that closes is no longer counted', async () => {
    await beat({ id: id(1) })
    await beat({ id: id(1), leaving: true })
    expect(onlineNow().total).toBe(0)
  })

  test('visitors gone quiet drop off after the online window', async () => {
    await beat({ id: id(1) })
    expect(onlineNow(Date.now() + ONLINE_FOR - 1000).total).toBe(1)
    expect(onlineNow(Date.now() + ONLINE_FOR + 1000).total).toBe(0)
  })

  test('a bad or expired token counts as a guest, and bad ids are refused', async () => {
    await beat({ id: id(1) }, 'not-a-real-token')
    expect(onlineNow()).toMatchObject({ total: 1, GUEST: 1 })
    expect((await beat({ id: 'short' })).status).toBe(400)
    expect((await beat({ id: '<script>alert(1)</script>-----' })).status).toBe(400)
  })

  test('only admins see the count', async () => {
    expect((await api().get('/api/admin/stats').set(auth(customer.token))).status).toBe(403)
  })
})
