import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  applyApiHeaders,
  clientIp,
  parseContactBody,
  rateLimit,
  validateContact,
} from './api/contact-guard.js'

function attachContactApi(
  middlewares: { use: (path: string, handler: (...args: any[]) => void) => void },
  accessKey: string | undefined,
) {
  middlewares.use('/api/contact', (req, res, next) => {
    applyApiHeaders(res)
    if (req.method === 'OPTIONS') {
      res.statusCode = 204
      res.end()
      return
    }
    if (req.method !== 'POST') {
      next()
      return
    }

    const contentType = String(req.headers['content-type'] || '')
    if (!contentType.includes('application/json')) {
      res.statusCode = 415
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: false, error: 'Content-Type must be application/json' }))
      return
    }

    const chunks: Buffer[] = []
    let size = 0
    req.on('data', (c: Buffer) => {
      size += c.length
      if (size <= 12000) chunks.push(c)
    })
    req.on('end', async () => {
      const send = (status: number, payload: unknown) => {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(payload))
      }

      if (size > 12000) {
        send(413, { ok: false, error: 'Payload too large' })
        return
      }
      if (!rateLimit(clientIp(req))) {
        send(429, { ok: false, error: 'Too many messages. Please try again later.' })
        return
      }

      try {
        const body = parseContactBody(Buffer.concat(chunks).toString() || '{}')
        const checked = validateContact(body)
        if (!checked.ok) {
          send(400, { ok: false, error: checked.error })
          return
        }
        if (checked.spam) {
          send(200, { ok: true })
          return
        }

        const key = accessKey || process.env.WEB3FORMS_ACCESS_KEY
        if (!key) {
          send(503, { ok: false, error: 'Mail delivery is not configured.' })
          return
        }

        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: key,
            name: checked.name,
            email: checked.email,
            from_name: checked.name,
            subject: `Portfolio message from ${checked.name}`,
            message: checked.message,
          }),
        })
        const data = (await r.json().catch(() => ({}))) as { success?: boolean }
        if (!r.ok || data.success === false) {
          send(502, { ok: false, error: 'Mail service unavailable' })
          return
        }
        send(200, { ok: true })
      } catch {
        send(400, { ok: false, error: 'Invalid JSON body' })
      }
    })
  })
}

function contactApiPlugin(accessKey: string | undefined): Plugin {
  return {
    name: 'contact-api',
    configureServer(server) {
      attachContactApi(server.middlewares, accessKey)
    },
    configurePreviewServer(server) {
      attachContactApi(server.middlewares, accessKey)
    },
  }
}

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

const previewHeaders = {
  ...securityHeaders,
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self'; connect-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), contactApiPlugin(env.WEB3FORMS_ACCESS_KEY)],
    server: {
      port: 5180,
      strictPort: true,
      headers: securityHeaders,
    },
    preview: {
      port: 5180,
      strictPort: true,
      headers: previewHeaders,
    },
    build: {
      sourcemap: false,
      assetsInlineLimit: 4096,
    },
  }
})
