import { projects } from '../data/content'

export default function Projects() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="section-pad relative z-10 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#4d7dff] uppercase">Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl md:text-5xl">Projects that ship.</h2>
          </div>
          <p className="max-w-sm text-sm text-[#5c6370] md:block">
            Live products and GitHub repositories, captured from my actual work.
          </p>
        </div>

        {featured && (
          <a
            href={featured.live ?? featured.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass relative mb-6 block min-h-[380px] overflow-hidden rounded-[1.5rem] sm:mb-8 sm:min-h-[460px] sm:rounded-[2rem] md:min-h-[520px]"
          >
            <img
              src={featured.image}
              alt={featured.title}
              className="absolute inset-0 h-full w-full max-w-none object-cover object-top transition duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white from-45% via-white/95 via-72% to-white/35 md:from-white md:via-white/80 md:to-white/20" />
            <div className="relative z-10 flex min-h-[380px] flex-col justify-end p-4 sm:min-h-[460px] sm:p-7 md:min-h-[520px] md:p-10">
              <div className="rounded-[1.2rem] bg-white/88 p-4 shadow-[0_10px_30px_rgba(255,255,255,0.55)] backdrop-blur-md md:rounded-none md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
                <p className="text-xs tracking-[0.18em] text-[#4d7dff] uppercase">
                  {featured.eyebrow} · {featured.year}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl md:text-4xl">{featured.title}</h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5c6370] md:text-base">{featured.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.stack.map((t) => (
                    <span key={t} className="rounded-full bg-white/70 px-3 py-1 text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-4 text-sm">
                  {featured.live && <span className="text-[#4d7dff]">Live ↗</span>}
                  <span>GitHub ↗</span>
                </div>
              </div>
            </div>
          </a>
        )}

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <article
              key={p.id}
              className="glass group relative min-h-[360px] overflow-hidden rounded-[1.4rem] transition hover:-translate-y-1 sm:min-h-[420px] sm:rounded-[1.8rem]"
            >
              <img
                src={p.image}
                alt={p.title}
                className="absolute inset-0 h-full w-full max-w-none object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white from-45% via-white/95 via-72% to-white/35 md:from-white md:via-white/82 md:to-white/25" />
              <div className="relative z-10 flex min-h-[360px] flex-col justify-end p-4 sm:min-h-[420px] sm:p-7">
                <div className="rounded-[1.2rem] bg-white/88 p-4 shadow-[0_10px_30px_rgba(255,255,255,0.55)] backdrop-blur-md md:rounded-none md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
                  <p className="text-[11px] tracking-[0.18em] text-[#4d7dff] uppercase">
                    {p.eyebrow} · {p.year}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl md:text-3xl">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c6370]">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-full bg-white/70 px-2.5 py-1 text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-4 text-sm">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-[#4d7dff]">
                        Live ↗
                      </a>
                    )}
                    <a href={p.repo} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
