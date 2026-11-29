import fs from 'node:fs'
import path from 'node:path'
import compression from 'compression'
import cors from 'cors'
import express from 'express'
import { config } from './config.js'
import { publicCache } from './lib/publicCache.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { authLimiter } from './middleware/rateLimit.js'
import adminRoutes from './routes/admin.routes.js'
import driverRoutes from './routes/driver.routes.js'
import authRoutes from './routes/auth.routes.js'
import myRestaurantRoutes from './routes/myRestaurant.routes.js'
import ordersRoutes from './routes/orders.routes.js'
import presenceRoutes from './routes/presence.routes.js'
import restaurantsRoutes from './routes/restaurants.routes.js'

/**
 * Sends the Brotli / gzip copy of a built file made at build time (client/scripts/precompress.mjs) when the
 * browser accepts it, instead of compressing the same file again for every visitor. Falls through to the plain
 * file (and the compression middleware) when there is no copy.
 */
function precompressed(dir) {
  const exists = new Map() // file → whether it has a .br / .gz copy (the built files never change while running)
  const has = (file) => {
    if (!exists.has(file)) exists.set(file, fs.existsSync(file))
    return exists.get(file)
  }
  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next()
    let file
    try {
      file = path.join(dir, path.normalize(decodeURIComponent(req.path)))
    } catch {
      return next() // malformed address: let the static handler answer it
    }
    if (!file.startsWith(dir + path.sep)) return next()
    const accepts = req.headers['accept-encoding'] || ''
    for (const [encoding, ext] of [['br', '.br'], ['gzip', '.gz']]) {
      if (!new RegExp(`\\b${encoding}\\b`).test(accepts) || !has(file + ext)) continue
      res.set({ 'Content-Encoding': encoding, Vary: 'Accept-Encoding' })
      res.type(path.extname(file)) // the type of the original file, not of .br / .gz
      return res.sendFile(file + ext, { immutable: true, maxAge: '1y' })
    }
    next()
  }
}

export const app = express()

// Railway (and most hosts) put the app behind a proxy; needed for correct client IPs in rate limiting.
app.set('trust proxy', 1)
// Gzip text responses (the JS bundle, CSS and API JSON shrink to about a quarter).
app.use(compression())
app.use(cors({ origin: config.corsOrigins }))
app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use(
  [
    '/api/auth/login',
    '/api/auth/register',
    '/api/auth/forgot-password',
    '/api/auth/reset-password',
    '/api/auth/verify-email',
    '/api/auth/resend-verification',
  ],
  authLimiter,
)
// Writes that can change the public restaurant pages (settings, menu, hiding a restaurant or a user, an owner
// verifying their email) clear their cache once the change is saved.
app.use(['/api/my-restaurant', '/api/admin', '/api/auth'], (req, res, next) => {
  if (req.method !== 'GET') res.on('finish', publicCache.clear)
  next()
})

app.use('/api/auth', authRoutes)
app.use('/api/restaurants', publicCache.middleware, restaurantsRoutes)
app.use('/api/orders', ordersRoutes)
app.use('/api/my-restaurant', myRestaurantRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/driver', driverRoutes)
app.use('/api/presence', presenceRoutes)

// In production the built React app (client/dist) is served by this same server,
// so the site and the API share one URL. Every non-API page returns index.html (React Router handles it).
const clientDist = process.env.CLIENT_DIST || path.resolve(import.meta.dirname, '../../client/dist')
if (fs.existsSync(path.join(clientDist, 'index.html'))) {
  // Built files in /assets have a content hash in their name, so a browser can keep them for a year;
  // photos for a week; index.html is always checked again so a new deploy shows up right away.
  const assets = path.join(clientDist, 'assets')
  app.use('/assets', precompressed(assets), express.static(assets, { index: false, immutable: true, maxAge: '1y' }))
  app.use(express.static(clientDist, { index: false, maxAge: '7d' }))
  app.get(/^(?!\/api(\/|$)).*/, (req, res) => res.sendFile(path.join(clientDist, 'index.html'), { headers: { 'Cache-Control': 'no-cache' } }))
}

app.use(notFound)
app.use(errorHandler)
