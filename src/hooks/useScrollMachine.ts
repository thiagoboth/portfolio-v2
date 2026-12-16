import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useScrollStore, SectionMetrics } from '../store/scrollStore'

// ─── Constants ────────────────────────────────────────────────────────────────
const TRANSITION_ZONE_PX = 280 // px zone at the end of each section for smooth crossfade
const MIN_READING_RATIO  = 0.92 // ~92% of viewport height per section so one swipe never skips two sections
const HERO_MIN_RATIO     = 1.05 // comfortable travel for Hero's scroll-driven cursor & typewriter

// ─── Helper ───────────────────────────────────────────────────────────────────
/** Polls window.lenis every 50ms until available, then calls cb */
export function waitForLenis(cb: (lenis: Lenis) => void): () => void {
  let cancelled = false
  const check = () => {
    if (cancelled) return
    const lenis = (window as unknown as { lenis?: Lenis }).lenis
    if (lenis) cb(lenis)
    else setTimeout(check, 50)
  }
  check()
  return () => { cancelled = true }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useScrollMachine() {
  const { setSections } = useScrollStore()

  // ── 1. MEASUREMENT ──────────────────────────────────────────────────────────
  useEffect(() => {
    let rafId: number

    const updateMetrics = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>('[data-section]')
      )
      if (nodes.length === 0) return

      const viewportH = window.innerHeight
      let cursorTop = 0

      const metrics: SectionMetrics[] = nodes.map((node, i) => {
        const isLast = i === nodes.length - 1
        // Measure the inner content wrapper (first child) so absolute positioning
        // doesn't collapse overflow measurements.
        const inner = node.firstElementChild as HTMLElement | null
        const contentH = Math.max(
          inner ? inner.scrollHeight : 0,
          node.scrollHeight,
          viewportH
        )
        const overflow = Math.max(0, contentH - viewportH)

        // Reading zone: enough scroll travel to read all overflowing content comfortably
        // AND large enough (~1 viewport) so a normal trackpad swipe moves 1 section at a time.
        const minReading = node.id === 'hero'
          ? Math.max(820, Math.round(viewportH * HERO_MIN_RATIO))
          : Math.max(720, Math.round(viewportH * MIN_READING_RATIO))
        const readingTravel = Math.max(overflow + 320, minReading)

        const top             = cursorTop
        const transitionStart = top + readingTravel
        // Last section has no outgoing transition zone so it stays 100% visible at page bottom
        const bottom          = isLast ? transitionStart : transitionStart + TRANSITION_ZONE_PX

        cursorTop = bottom

        return {
          id: node.id,
          top,
          transitionStart,
          bottom,
          height: readingTravel,
        }
      })

      setSections(metrics)

      // Total track height = last section's bottom + 1 viewport height,
      // so max window.scrollY (= trackHeight - viewportH) reaches lastSection.bottom exactly.
      const trackEl = document.getElementById('magnetic-scroll-track')
      if (trackEl && metrics.length > 0) {
        const totalTrackHeight = metrics[metrics.length - 1].bottom + viewportH
        trackEl.style.height = `${totalTrackHeight}px`
      }
    }

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateMetrics)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    document.querySelectorAll('[data-section]').forEach(node => {
      observer.observe(node)
      if (node.firstElementChild) observer.observe(node.firstElementChild)
    })

    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('orientationchange', scheduleUpdate)

    scheduleUpdate()

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('orientationchange', scheduleUpdate)
    }
  }, [setSections])

  // ── 2. CONTINUOUS SCROLL SYNC (no scroll-hijacking or wheel locking) ───────
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const syncScroll = (rawScrollY?: number) => {
      const {
        sections,
        activeSectionId,
        setActiveSectionId,
        setTransitionProgress,
      } = useScrollStore.getState()

      if (sections.length === 0) return

      const maxScroll = sections[sections.length - 1].bottom
      const scrollY = Math.max(0, Math.min(rawScrollY ?? window.scrollY, maxScroll))

      // Find the section owning this scrollY (inclusive fallback to last section at bottom)
      let activeSec = sections.find(s => scrollY >= s.top && scrollY < s.bottom)
      if (!activeSec) {
        activeSec = scrollY <= sections[0].top
          ? sections[0]
          : sections[sections.length - 1]
      }

      if (activeSec.id !== activeSectionId) {
        setActiveSectionId(activeSec.id)
      }

      // Reading zone (or last section where bottom === transitionStart)
      if (scrollY <= activeSec.transitionStart || activeSec.bottom === activeSec.transitionStart) {
        setTransitionProgress(0)
        return
      }

      // Smooth crossfade transition zone (0.0 → 1.0) driven 1:1 by user scroll
      const progress = Math.min(
        (scrollY - activeSec.transitionStart) / (activeSec.bottom - activeSec.transitionStart),
        1
      )
      setTransitionProgress(progress)
    }

    const onNativeScroll = () => syncScroll(window.scrollY)
    window.addEventListener('scroll', onNativeScroll, { passive: true })

    const cancelWait = waitForLenis((lenis) => {
      const onLenisScroll = ({ scroll }: { scroll: number }) => {
        syncScroll(scroll)
      }

      lenis.on('scroll', onLenisScroll)
      syncScroll(lenis.scroll)

      cleanupRef.current = () => {
        lenis.off('scroll', onLenisScroll)
      }
    })

    // Initial sync
    syncScroll(window.scrollY)

    return () => {
      window.removeEventListener('scroll', onNativeScroll)
      cancelWait()
      cleanupRef.current?.()
    }
  }, [])
}
