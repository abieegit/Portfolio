import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { certifications } from '../data/content'

type Phase = 'stack' | 'fanning' | 'show'

export default function Certifications() {
  const section = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const phase = useRef<Phase>('stack')
  const active = useRef(0)
  const paused = useRef(false)
  const cycleTimer = useRef(0)
  const fanTween = useRef<gsap.core.Timeline | null>(null)
  const [caption, setCaption] = useState(certifications[0].title)
  const [indexLabel, setIndexLabel] = useState(`1 / ${certifications.length}`)

  const cards = () => cardRefs.current.filter((el): el is HTMLAnchorElement => Boolean(el))

  const stackPose = (animate = false) => {
    const list = cards()
    if (!list.length) return
    const vars = {
      xPercent: -50,
      yPercent: -50,
      x: (i: number) => i * 2.4,
      y: (i: number) => i * 2.2,
      rotate: (i: number) => (i - (list.length - 1) / 2) * 1.35,
      scale: 0.9,
      opacity: 1,
      zIndex: (i: number) => list.length - i,
      duration: animate ? 0.55 : 0,
      ease: 'power3.out',
      overwrite: true as const,
    }
    if (animate) gsap.to(list, vars)
    else gsap.set(list, vars)
  }

  const fanSlots = (focus: number | null) => {
    const list = cards()
    const mid = (list.length - 1) / 2
    const w = window.innerWidth
    const spread = w < 480 ? 16 : w < 768 ? 26 : w < 1100 ? 50 : Math.min(86, w * 0.055)
    const tilt = w < 768 ? 3.8 : 6.4
    const restScale = w < 768 ? 0.84 : 0.74
    return list.map((_, i) => {
      const offset = i - mid
      const focused = focus === i
      return {
        x: focused ? 0 : offset * spread,
        y: focused ? -6 : (w < 768 ? 10 : 18) + Math.abs(offset) * (w < 768 ? 5 : 8),
        rotate: focused ? 0 : offset * tilt,
        scale: focused ? 1 : restScale,
        zIndex: focused ? 50 : 24 - Math.round(Math.abs(offset)),
        opacity: focused ? 1 : 0.9,
      }
    })
  }

  const showOne = (next: number) => {
    const list = cards()
    if (!list.length) return
    const wrapped = (next + list.length) % list.length
    active.current = wrapped
    const slots = fanSlots(wrapped)
    list.forEach((card, i) => {
      gsap.to(card, {
        xPercent: -50,
        yPercent: -50,
        ...slots[i],
        duration: 0.78,
        ease: 'power3.out',
        overwrite: true,
      })
    })
    setCaption(certifications[wrapped].title)
    setIndexLabel(`${wrapped + 1} / ${list.length}`)
  }

  const fanOut = () => {
    const list = cards()
    if (!list.length || phase.current !== 'stack') return
    phase.current = 'fanning'
    fanTween.current?.kill()
    const openSlots = fanSlots(null)
    const tl = gsap.timeline({
      delay: 0.28,
      onComplete: () => {
        phase.current = 'show'
        showOne(0)
      },
    })

    list.forEach((_, i) => {
      const featured = fanSlots(i)
      tl.to(
        list,
        {
          xPercent: -50,
          yPercent: -50,
          x: (idx: number) => featured[idx].x,
          y: (idx: number) => featured[idx].y,
          rotate: (idx: number) => featured[idx].rotate,
          scale: (idx: number) => featured[idx].scale,
          zIndex: (idx: number) => featured[idx].zIndex,
          opacity: (idx: number) => featured[idx].opacity,
          duration: 0.7,
          ease: 'power3.out',
        },
        i === 0 ? 0 : '+=0.12',
      )
      tl.add(() => {
        setCaption(certifications[i].title)
        setIndexLabel(`${i + 1} / ${list.length}`)
      })
      if (i < list.length - 1) {
        tl.to(
          list,
          {
            xPercent: -50,
            yPercent: -50,
            x: (idx: number) => openSlots[idx].x,
            y: (idx: number) => openSlots[idx].y,
            rotate: (idx: number) => openSlots[idx].rotate,
            scale: (idx: number) => openSlots[idx].scale,
            zIndex: (idx: number) => openSlots[idx].zIndex,
            opacity: (idx: number) => openSlots[idx].opacity,
            duration: 0.38,
            ease: 'power2.inOut',
          },
          '+=0.42',
        )
      }
    })

    fanTween.current = tl
  }

  useEffect(() => {
    stackPose()
    const node = section.current
    if (!node) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.42) {
          if (phase.current === 'stack') fanOut()
        } else if (!entry.isIntersecting) {
          fanTween.current?.kill()
          phase.current = 'stack'
          active.current = 0
          paused.current = false
          stackPose(true)
          setCaption(certifications[0].title)
          setIndexLabel(`1 / ${certifications.length}`)
        }
      },
      { threshold: [0, 0.42, 0.7] },
    )
    io.observe(node)

    const onResize = () => {
      if (phase.current === 'stack') stackPose()
      else if (phase.current === 'show') showOne(active.current)
    }
    window.addEventListener('resize', onResize)

    const tick = () => {
      if (phase.current === 'show' && !paused.current) {
        showOne(active.current + 1)
      }
      cycleTimer.current = window.setTimeout(tick, 2400)
    }
    cycleTimer.current = window.setTimeout(tick, 2400)

    return () => {
      io.disconnect()
      window.removeEventListener('resize', onResize)
      fanTween.current?.kill()
      window.clearTimeout(cycleTimer.current)
    }
  }, [])

  return (
    <section ref={section} id="certs" className="relative z-10 scroll-mt-24 overflow-x-clip py-14 sm:py-20">
      <div className="glass mx-auto mb-6 max-w-[92vw] rounded-[1.4rem] px-4 py-4 sm:mb-8 sm:px-5">
        <p className="text-xs tracking-[0.22em] text-[#4d7dff] uppercase">Credentials</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl md:text-5xl">Certificates in motion.</h2>
        <p className="mt-3 max-w-xl text-sm text-[#5c6370]">
          Scroll in and the stack fans out, showing each certificate one by one.
        </p>
      </div>

      <div
        className="relative mx-auto h-[min(58vh,480px)] w-[min(94vw,1100px)] sm:h-[min(68vh,600px)] md:h-[74vh]"
        onMouseEnter={() => {
          paused.current = true
        }}
        onMouseLeave={() => {
          paused.current = false
        }}
      >
        {certifications.map((c, i) => (
          <a
            key={c.title}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            href={c.file ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-1/2 left-1/2 block w-[min(86vw,620px)]"
            onMouseEnter={() => {
              paused.current = true
              if (phase.current === 'show') showOne(i)
            }}
          >
            <div className="glass rounded-[1.2rem] p-2 sm:rounded-[1.6rem] sm:p-3">
              <img
                src={c.image}
                alt={c.title}
                className="h-[min(44vh,360px)] w-full rounded-[0.9rem] object-contain sm:h-[min(54vh,500px)] sm:rounded-[1.1rem] md:h-[62vh]"
              />
            </div>
          </a>
        ))}
      </div>

      <div className="glass mx-auto mt-5 flex max-w-[92vw] items-start justify-between gap-3 rounded-[1.4rem] px-4 py-3 sm:items-center sm:rounded-full sm:px-5">
        <p className="min-w-0 flex-1 text-sm leading-snug text-[#5c6370]">{caption}</p>
        <p className="shrink-0 text-xs tracking-[0.16em] text-[#4d7dff] uppercase">{indexLabel}</p>
      </div>
    </section>
  )
}
