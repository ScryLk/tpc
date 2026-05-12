'use client'

import { useEffect, useState, useRef } from 'react'

type Options = {
  targetRef?: React.RefObject<HTMLElement | null>
  speed?: number
}

/**
 * Returns 0-1 scroll progress relative to a target element (or first viewport).
 * Useful for driving 3D scene transforms tied to scroll.
 */
export function useScrollProgress({ targetRef, speed = 1 }: Options = {}) {
  const [progress, setProgress] = useState(0)
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    function calc() {
      let raw: number
      if (targetRef?.current) {
        const rect = targetRef.current.getBoundingClientRect()
        const total = rect.height + window.innerHeight
        const seen = window.innerHeight - rect.top
        raw = seen / total
      } else {
        raw = window.scrollY / window.innerHeight
      }
      const clamped = Math.max(0, Math.min(1, raw * speed))
      setProgress(clamped)
    }

    function onScroll() {
      if (rafId.current != null) return
      rafId.current = requestAnimationFrame(() => {
        calc()
        rafId.current = null
      })
    }

    calc()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', calc)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', calc)
      if (rafId.current != null) cancelAnimationFrame(rafId.current)
    }
  }, [targetRef, speed])

  return progress
}
