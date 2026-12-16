import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration       : 0.95,
      easing         : (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel    : true,
      wheelMultiplier: 0.78,

      // ── Mobile / touch ──────────────────────────────────────────────────────
      syncTouch      : true,
      touchMultiplier: 1.4,
    })

    lenisRef.current = lenis

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // GSAP ticker passes time in SECONDS; lenis.raf() expects MILLISECONDS.
    // Correct conversion: multiply by 1000.
    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    // Expose lenis globally for the scroll machine
    ;(window as any).lenis = lenis

    return () => {
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
      delete (window as any).lenis
    }
  }, [])

  return lenisRef
}
