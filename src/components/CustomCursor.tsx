import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, input, textarea, select, label, [data-cursor], [role="button"]'

export default function CustomCursor() {
  const core = useRef<HTMLDivElement>(null)
  const blob = useRef<HTMLDivElement>(null)
  const trail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    document.body.classList.add('has-custom-cursor')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let bx = x
    let by = y
    let tx = x
    let ty = y
    let hovering = false
    let visible = true
    let raf = 0

    const setHover = (clientX: number, clientY: number) => {
      const t = document.elementFromPoint(clientX, clientY) as HTMLElement | null
      hovering = Boolean(t?.closest(INTERACTIVE))
    }

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      visible = true
      setHover(x, y)
    }
    const onLeave = () => {
      visible = false
    }

    const loop = () => {
      bx += (x - bx) * 0.22
      by += (y - by) * 0.22
      tx += (x - tx) * 0.1
      ty += (y - ty) * 0.1
      const stretch = Math.min(1.45, 1 + Math.hypot(x - bx, y - by) / 90)
      const opacity = visible ? '1' : '0'

      if (core.current) {
        core.current.style.opacity = opacity
        core.current.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0) scale(${hovering ? 1.15 : 1})`
      }
      if (blob.current) {
        blob.current.style.opacity = opacity
        blob.current.style.transform = `translate3d(${bx - 16}px, ${by - 16}px, 0) scale(${hovering ? 1.35 : stretch})`
        blob.current.style.borderRadius = hovering ? '10px' : '999px'
        blob.current.style.borderColor = hovering ? '#111318' : 'rgba(17,19,24,0.72)'
        blob.current.style.background = hovering ? 'rgba(77,125,255,0.18)' : 'rgba(255,255,255,0.28)'
      }
      if (trail.current) {
        trail.current.style.opacity = visible ? '0.55' : '0'
        trail.current.style.transform = `translate3d(${tx - 42}px, ${ty - 42}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={trail}
        className="absolute h-[84px] w-[84px] rounded-full blur-xl"
        style={{ background: 'radial-gradient(circle, rgba(77,125,255,0.42), transparent 70%)' }}
      />
      <div
        ref={blob}
        className="absolute h-8 w-8 border-2 shadow-[0_0_0_1px_rgba(255,255,255,0.9),0_0_18px_rgba(77,125,255,0.45)] backdrop-blur-sm transition-[border-radius,background,border-color] duration-150"
        style={{ borderColor: 'rgba(17,19,24,0.72)', background: 'rgba(255,255,255,0.28)' }}
      />
      <div
        ref={core}
        className="absolute h-1.5 w-1.5 rounded-full bg-[#111318] shadow-[0_0_0_2px_#fff,0_0_10px_rgba(77,125,255,0.85)]"
      />
    </div>
  )
}
