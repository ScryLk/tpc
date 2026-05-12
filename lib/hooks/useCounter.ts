'use client'

import { useEffect, useState } from 'react'

/**
 * Animates a counter from 0 to target when `start` is true.
 * Uses cubic ease-out for natural deceleration.
 */
export function useCounter(target: number, duration = 1800, start = true) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    const startTime = performance.now()
    let rafId: number

    function tick(now: number) {
      const t = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration, start])

  return value
}
