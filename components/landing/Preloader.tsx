'use client'

import { useEffect, useState } from 'react'
import { Logo } from '@/components/ui/Logo'

export function Preloader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const duration = 2000
    let rafId: number

    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 2)
      setCount(Math.round(eased * 100))
      if (t < 1) rafId = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 300)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div
      className={`fixed inset-0 z-[1000] bg-bg flex flex-col justify-end p-6 md:p-10 transition-transform duration-[1000ms] ease-[cubic-bezier(0.7,0,0.2,1)] delay-[400ms] ${
        done ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden={done}
    >
      <div className="absolute top-6 md:top-10 left-6 md:left-10 flex items-center gap-3">
        <Logo size={48} priority />
      </div>

      <div className="absolute top-1/2 right-6 md:right-10 w-1.5 h-1.5 bg-red rounded-full blink" />

      <div className="flex items-baseline justify-between gap-6 md:gap-10">
        <div className="preloader-bar flex-1 h-10 md:h-14 bg-red rounded-sm" />
        <div className="font-sans font-medium text-[clamp(52px,9vw,140px)] text-ink leading-[0.9] tracking-[-0.04em] tabular-nums">
          {String(count).padStart(2, '0')}%
        </div>
      </div>
    </div>
  )
}
