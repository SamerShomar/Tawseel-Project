import { useEffect } from 'react'
import { BASE_URL, tokenStore } from '@/lib/api'

// Tells the server this browser is on the site, so the admin dashboard can show how many people are online.
// A random id per browser (several tabs count once); no personal data is sent besides the login token,
// which only tells the server the kind of account.
const KEY = 'tawseel_visitor'
let fallbackId = null

function visitorId() {
  const make = () => (globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`)
  try {
    let id = localStorage.getItem(KEY)
    if (!id) localStorage.setItem(KEY, (id = make()))
    return id
  } catch {
    return (fallbackId ??= make()) // storage blocked: one id for as long as the page is open
  }
}

/** Heartbeat about once a minute while the tab is visible, right away on login/logout, and "leaving" on close. */
export function usePresence(userKey) {
  useEffect(() => {
    if (typeof fetch !== 'function') return
    const id = visitorId()
    const url = `${BASE_URL}/presence`

    const beat = () => {
      if (document.visibilityState !== 'visible') return
      const token = tokenStore.get()
      fetch(url, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
        body: JSON.stringify({ id }),
      }).catch(() => {})
    }
    const leave = () => navigator.sendBeacon?.(url, new Blob([JSON.stringify({ id, leaving: true })], { type: 'application/json' }))

    beat()
    const timer = setInterval(beat, 60_000)
    document.addEventListener('visibilitychange', beat)
    window.addEventListener('pagehide', leave)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', beat)
      window.removeEventListener('pagehide', leave)
    }
  }, [userKey])
}
