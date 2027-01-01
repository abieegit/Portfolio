import { useEffect, useRef } from 'react'

export default function PortraitScene() {
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = frame.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`
    }
    const onLeave = () => {
      el.style.transform = 'rotateY(0deg) rotateX(0deg)'
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="relative" style={{ perspective: '1400px' }}>
      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(110,168,255,0.28),transparent_68%)] blur-2xl" />
      <div
        ref={frame}
        className="relative w-[min(72vw,280px)] bg-transparent transition-transform duration-150 ease-out sm:w-[min(58vw,320px)] lg:w-[340px] xl:w-[440px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img
          src="/portrait.png"
          alt="Muhammad Abdullah"
          className="block h-auto w-full bg-transparent object-contain drop-shadow-[0_24px_40px_rgba(20,30,60,0.22)]"
        />
      </div>
    </div>
  )
}
