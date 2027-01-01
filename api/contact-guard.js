const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 5
const hits = new Map()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function applyApiHeaders(res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
}

export function clientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

export function rateLimit(ip) {
  const now = Date.now()
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      const recentTimes = times.filter((t) => now - t < WINDOW_MS)
      if (recentTimes.length) hits.set(key, recentTimes)
      else hits.delete(key)
    }
  }
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent)
    return false
  }
  recent.push(now)
  hits.set(ip, recent)
  return true
}

function clean(value, max) {
  return String(value || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, max)
}

export function parseContactBody(raw) {
  if (raw == null) return {}
  if (typeof raw === 'string') {
    if (raw.length > 12000) throw new Error('Payload too large')
    return JSON.parse(raw || '{}')
  }
  if (typeof raw === 'object') return raw
  return {}
}

export function validateContact(body) {
  const honeypot = clean(body.website || body.company || '', 120)
  if (honeypot) {
    return { ok: true, spam: true }
  }

  const name = clean(body.name, 80)
  const email = clean(body.email, 120).toLowerCase()
  const message = clean(body.message, 4000)

  if (name.length < 2) return { ok: false, error: 'Please enter your name.' }
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'Please enter a valid email.' }
  if (message.length < 10) return { ok: false, error: 'Please enter a longer message.' }

  return { ok: true, spam: false, name, email, message }
}
