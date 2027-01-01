import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      message: String(data.get('message') || '').trim(),
      website: String(data.get('website') || ''),
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not send')
      setStatus('ok')
      form.reset()
    } catch (err) {
      const subject = encodeURIComponent(`Portfolio message from ${payload.name}`)
      const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} <${payload.email}>`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('err')
      setError(
        err instanceof Error
          ? `${err.message} Opening your email app as a backup.`
          : 'Could not send',
      )
    }
  }

  return (
    <section id="contact" className="section-pad relative z-10 scroll-mt-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div className="glass rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6 md:p-8">
          <p className="text-xs tracking-[0.22em] text-[#4d7dff] uppercase">Contact</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl md:text-5xl">Let’s build something quiet and excellent.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5c6370]">
            Tell me about the product, the stack, or the messy process you want automated. I read every
            message.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <a href={`mailto:${profile.email}`} className="block break-all text-[#111318]">
              {profile.email}
            </a>
            <p className="text-[#5c6370]">{profile.phone}</p>
            <p className="text-[#5c6370]">{profile.location}</p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="glass rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6 md:p-8" autoComplete="on">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <label className="block text-xs tracking-[0.16em] uppercase">
            Name
            <input
              required
              name="name"
              maxLength={80}
              autoComplete="name"
              className="glass-input mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#4d7dff]"
            />
          </label>
          <label className="mt-4 block text-xs tracking-[0.16em] uppercase">
            Email
            <input
              required
              type="email"
              name="email"
              maxLength={120}
              autoComplete="email"
              className="glass-input mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#4d7dff]"
            />
          </label>
          <label className="mt-4 block text-xs tracking-[0.16em] uppercase">
            Message
            <textarea
              required
              name="message"
              rows={5}
              minLength={10}
              maxLength={4000}
              className="glass-input mt-2 w-full resize-none rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#4d7dff]"
            />
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 w-full rounded-full bg-[#111318] py-3 text-sm text-white transition hover:bg-[#4d7dff] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'ok' && (
            <p className="mt-3 text-sm text-[#4d7dff]">Sent. I’ll get back to you soon.</p>
          )}
          {status === 'err' && <p className="mt-3 text-sm text-red-700">{error}</p>}
        </form>
      </div>
      <footer className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-[#5c6370]">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Glass · WebGL · Lahore</span>
      </footer>
    </section>
  )
}
