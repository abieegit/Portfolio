import {
  applyApiHeaders,
  clientIp,
  parseContactBody,
  rateLimit,
  validateContact,
} from './contact-guard.js'

export default async function handler(req, res) {
  applyApiHeaders(res)

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }

  const contentType = String(req.headers['content-type'] || '')
  if (!contentType.includes('application/json')) {
    res.status(415).json({ ok: false, error: 'Content-Type must be application/json' })
    return
  }

  const length = Number(req.headers['content-length'] || 0)
  if (length > 12000) {
    res.status(413).json({ ok: false, error: 'Payload too large' })
    return
  }

  if (!rateLimit(clientIp(req))) {
    res.status(429).json({ ok: false, error: 'Too many messages. Please try again later.' })
    return
  }

  let body
  try {
    body = parseContactBody(req.body)
  } catch {
    res.status(400).json({ ok: false, error: 'Invalid JSON body' })
    return
  }

  const checked = validateContact(body)
  if (!checked.ok) {
    res.status(400).json({ ok: false, error: checked.error })
    return
  }
  if (checked.spam) {
    res.status(200).json({ ok: true })
    return
  }

  const key = String(process.env.WEB3FORMS_ACCESS_KEY || '').trim()
  if (!key) {
    res.status(503).json({ ok: false, error: 'Mail delivery is not configured.' })
    return
  }

  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'Portfolio-Contact/1.0',
      },
      body: JSON.stringify({
        access_key: key,
        name: checked.name,
        email: checked.email,
        from_name: checked.name,
        subject: `Portfolio message from ${checked.name}`,
        message: checked.message,
      }),
    })
    const text = await r.text()
    let data = {}
    try {
      data = JSON.parse(text)
    } catch {
      // non-JSON response (e.g. Cloudflare challenge or HTML error)
    }
    if (!r.ok || data.success === false) {
      console.error('Web3Forms rejected request:', r.status, text.slice(0, 300))
      const detail = typeof data.message === 'string' && data.message.trim() ? data.message.trim() : `Mail service unavailable (${r.status})`
      res.status(502).json({ ok: false, error: detail })
      return
    }
    res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Web3Forms fetch failed:', err)
    res.status(502).json({ ok: false, error: 'Mail service unavailable' })
  }
}
