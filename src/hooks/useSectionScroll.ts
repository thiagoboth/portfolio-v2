import { useState, useEffect, useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import { useScrollStore } from '../store/scrollStore'

/**
 * Translates a section's inner content upward when it overflows the viewport.
 * Guaranteed to finish scrolling 100% of the overflow BEFORE the section's
 * transitionStart, so content never fades out before the user can read it all.
 */
export function useSectionScroll(sectionId: string) {
  const ref = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState(0)
  const { scrollY } = useScroll()

  useEffect(() => {
    const updateMeasurements = () => {
      if (ref.current) {
        const maxScroll = Math.max(0, ref.current.scrollHeight - window.innerHeight)
        setOverflow(maxScroll > 0 ? maxScroll + 48 : 0)
      }
    }

    updateMeasurements()
    window.addEventListener('resize', updateMeasurements)

    const observer = new ResizeObserver(updateMeasurements)
    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      window.removeEventListener('resize', updateMeasurements)
      observer.disconnect()
    }
  }, [])

  const y = useTransform(scrollY, (currentY) => {
    if (overflow <= 0) return 0
    const metrics = useScrollStore.getState().sections.find(s => s.id === sectionId)
    if (!metrics) return 0

    // Reserve the final 100px of the reading zone as a steady pause at the bottom
    const start = metrics.top + 40
    const end = Math.max(start + 1, metrics.transitionStart - 100)
    const progress = Math.max(0, Math.min(1, (currentY - start) / (end - start)))
    return -overflow * progress
  })

  return { ref, y }
}
