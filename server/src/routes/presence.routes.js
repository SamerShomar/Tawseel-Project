// POST /api/presence — "this browser is on the site" heartbeat (or "leaving" when its tab closes).
import { Router } from 'express'
import { z } from 'zod'
import { heartbeat } from '../lib/presence.js'
import { validate } from '../middleware/validate.js'

const router = Router()

const schema = z.object({
  id: z.string().regex(/^[A-Za-z0-9-]{16,64}$/),
  leaving: z.boolean().optional(),
})

router.post('/', validate(schema), (req, res) => {
  heartbeat(req, req.body.id, { leaving: req.body.leaving })
  res.status(204).end()
})

export default router
