import { ipKeyGenerator, rateLimit } from 'express-rate-limit'

const common = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'محاولات كثيرة، حاول مرة أخرى بعد قليل' },
}

/** The account a request is about: the email typed in, or the token from a reset / verify link. */
const accountOf = (req) => {
  const { email, token } = req.body || {}
  if (typeof email === 'string' && email.trim()) return email.trim().toLowerCase()
  if (typeof token === 'string' && token) return token
  return null
}

/**
 * Slows down password guessing and email spam on login, register and the password / email links. Two limits:
 *
 *  - Per account (address + email or token): a few tries, which is what stops guessing one account's password.
 *  - Per address: a high cap, which stops one address from going through many accounts. It is high on purpose:
 *    a whole campus or mobile network often reaches the site from one shared public address, and a low per-address
 *    limit would lock everyone out after the first few people logged in.
 */
export function createAuthLimiters({ perAccount = 10, perAddress = 300, skip = () => process.env.NODE_ENV === 'test' } = {}) {
  return [
    rateLimit({ ...common, limit: perAddress, skip }),
    rateLimit({
      ...common,
      limit: perAccount,
      skip: (req, res) => skip(req, res) || accountOf(req) === null,
      keyGenerator: (req) => `${ipKeyGenerator(req.ip)}|${accountOf(req)}`,
    }),
  ]
}

export const authLimiter = createAuthLimiters()
