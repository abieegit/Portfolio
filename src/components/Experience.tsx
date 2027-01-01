import { education, experience } from '../data/content'

export default function Experience() {
  return (
    <>
      <section id="experience" className="section-pad relative z-10 scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass h-fit rounded-[1.6rem] p-6">
            <p className="text-xs tracking-[0.22em] text-[#4d7dff] uppercase">Path</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl md:text-5xl">Companies & craft.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5c6370]">
              From junior web design to frontend internships and AI-heavy product work — always shipping
              interfaces people actually use.
            </p>
          </div>
          <ol className="relative space-y-5">
            {experience.map((job) => (
              <li key={job.company} className="glass rounded-[1.6rem] p-6 transition hover:-translate-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{job.company}</h3>
                  <span className="text-xs text-[#5c6370]">{job.period}</span>
                </div>
                <p className="mt-1 text-sm text-[#4d7dff]">
                  {job.role} · {job.place}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#5c6370]">
                  {job.points.map((p) => (
                    <li key={p}>— {p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="education" className="relative z-10 px-4 pb-10 sm:px-5 md:px-10">
        <div className="glass mx-auto max-w-6xl rounded-[1.8rem] p-5 sm:p-8 md:p-10">
          <p className="text-xs tracking-[0.22em] text-[#4d7dff] uppercase">Education</p>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{education.degree}</h2>
          <p className="mt-2 text-sm text-[#5c6370]">
            {education.school} · {education.place}
          </p>
        </div>
      </section>
    </>
  )
}
