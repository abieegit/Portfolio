import { profile, skills } from '../data/content'
import PortraitScene from './PortraitScene'

export default function Hero() {
  return (
    <section id="top" className="relative z-10 min-h-screen scroll-mt-24 px-4 pt-24 pb-14 sm:px-5 sm:pt-28 md:px-10 md:pt-32 md:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="min-w-0 w-full max-w-xl">
          <p className="glass island inline-flex max-w-full items-center gap-2 px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6ea8ff] shadow-[0_0_10px_#6ea8ff]" />
            Available for product teams
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.35rem,9vw,5.2rem)] leading-[0.95] font-semibold tracking-tight">
            {profile.first}
            <br />
            <span className="bg-gradient-to-r from-[#4d7dff] via-[#7b6cff] to-[#4d7dff] bg-clip-text text-transparent">
              {profile.last}
            </span>
          </h1>
          <p className="mt-4 font-display text-xl text-[#3d4a63] sm:text-2xl md:text-3xl">{profile.role}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5c6370] md:text-lg">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-[#111318] px-6 py-3 text-sm text-white shadow-[0_10px_30px_rgba(17,19,24,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(110,168,255,0.35)]"
            >
              View projects
            </a>
            <a href="#contact" className="glass island px-6 py-3 text-sm transition hover:-translate-y-0.5">
              Let’s talk
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="island px-5 py-3 text-sm text-[#5c6370] hover:text-[#111318]">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="island px-5 py-3 text-sm text-[#5c6370] hover:text-[#111318]">
              LinkedIn
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {skills.slice(0, 12).map((s) => (
              <span key={s} className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs text-[#5c6370] shadow-sm">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="flex w-full shrink-0 justify-center lg:w-auto">
          <PortraitScene />
        </div>
      </div>
    </section>
  )
}
