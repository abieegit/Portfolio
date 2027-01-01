import { useEffect } from 'react'
import Lenis from 'lenis'
import BackgroundScene from './components/BackgroundScene'
import Contact from './components/Contact'
import Certifications from './components/Certifications'
import CustomCursor from './components/CustomCursor'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!target) return
      const id = target.getAttribute('href')
      if (!id || id === '#') return
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -12 })
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <BackgroundScene />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Certifications />
        <Experience />
        <Contact />
      </main>
    </>
  )
}
