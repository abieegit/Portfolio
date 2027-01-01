import { useState } from 'react'
import { profile } from '../data/content'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#certs', label: 'Certs' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="pointer-events-none fixed top-0 z-50 flex w-full justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-6 md:pt-6">
      <div className="pointer-events-auto w-[min(96vw,1180px)]">
        <nav className="glass island flex w-full items-center gap-2 px-3 py-2.5 md:gap-6 md:px-5">
          <a
            href="#top"
            className="flex items-center gap-2 rounded-full px-2 py-2 text-sm font-medium sm:px-3"
            onClick={() => setOpen(false)}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#111318] font-display text-xs text-white">
              MA
            </span>
            <span className="hidden sm:inline">Abdullah</span>
          </a>
          <div className="hidden items-center gap-3 md:flex lg:gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-[#5c6370] transition hover:bg-white/70 hover:text-[#111318]"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={profile.resume}
              className="rounded-full bg-[#111318] px-4 py-2 text-sm text-white transition hover:bg-[#4d7dff] sm:px-5"
            >
              Resume
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full text-[#111318] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="flex w-4 flex-col gap-1.5">
                <span className={`h-0.5 w-full bg-current transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
                <span className={`h-0.5 w-full bg-current transition ${open ? 'opacity-0' : ''}`} />
                <span className={`h-0.5 w-full bg-current transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </nav>
        {open && (
          <div
            id="mobile-nav"
            className="mt-2 rounded-[1.4rem] border border-[#111318]/10 bg-white p-2.5 shadow-[0_18px_40px_rgba(17,19,24,0.14)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#111318] transition hover:bg-[#f3f5f9] active:bg-[#e9edf5]"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
