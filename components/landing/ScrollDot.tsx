'use client'

import { useEffect, useRef } from 'react'
import { stageState, subscribeScrollFrame } from '@/lib/stage-store'

export function ScrollDot() {
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let lastY = -1
    return subscribeScrollFrame(() => {
      if (!dotRef.current) return
      const minY = 84
      const maxY = window.innerHeight - 84
      const y = minY + (maxY - minY) * stageState.scrollProgress
      if (Math.abs(y - lastY) < 0.25) return
      lastY = y
      dotRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    })
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 right-6 w-2 h-2 rounded-full z-[55] pointer-events-none hidden md:block"
      style={{
        backgroundColor: 'var(--acc)',
        boxShadow: '0 0 12px color-mix(in srgb, var(--acc) 65%, transparent)',
        transform: 'translate3d(0, 84px, 0)',
      }}
    />
  )
}
