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
            className="glass group mb-6 grid overflow-hidden rounded-[1.5rem] transition hover:-translate-y-1 sm:mb-8 sm:rounded-[2rem] lg:grid-cols-[1.2fr_1fr]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#111318]/8 bg-[#f4f6fb] lg:aspect-auto lg:min-h-[400px] lg:border-r lg:border-b-0">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-center bg-white/85 p-5 backdrop-blur-md sm:p-7 md:p-9">
              <p className="text-xs tracking-[0.18em] text-[#4d7dff] uppercase">
                {featured.eyebrow} · {featured.year}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl md:text-4xl">{featured.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#5c6370] md:text-base">{featured.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.stack.map((t) => (
                  <span key={t} className="rounded-full bg-[#f2f4f8] px-3 py-1 text-[11px] font-medium text-[#111318]/80">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-4 text-sm font-medium">
                {featured.live && <span className="text-[#4d7dff]">Live ↗</span>}
                <span>GitHub ↗</span>
              </div>
            </div>
          </a>
        )}

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <article
              key={p.id}
              className="glass group flex flex-col overflow-hidden rounded-[1.4rem] transition hover:-translate-y-1 sm:rounded-[1.8rem]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#111318]/8 bg-[#f4f6fb]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between bg-white/85 p-5 backdrop-blur-md sm:p-7">
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-[#4d7dff] uppercase">
                    {p.eyebrow} · {p.year}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl md:text-3xl">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c6370]">{p.description}</p>
                </div>
                <div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-full bg-[#f2f4f8] px-2.5 py-1 text-[11px] font-medium text-[#111318]/80">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-4 text-sm font-medium">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-[#4d7dff] hover:underline">
                        Live ↗
                      </a>
                    )}
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="hover:underline">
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
