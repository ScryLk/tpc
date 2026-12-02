'use client'

import { useEffect, useState } from 'react'
import { Logo } from '@/components/ui/Logo'

export function Preloader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      setHidden(true)
      return
    }

    const start = performance.now()
    const duration = 1050
    let rafId = 0
    let hideTimer: ReturnType<typeof setTimeout> | undefined
    let doneTimer: ReturnType<typeof setTimeout> | undefined

    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        doneTimer = setTimeout(() => {
          setDone(true)
          hideTimer = setTimeout(() => setHidden(true), 1050)
        }, 120)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      if (doneTimer) clearTimeout(doneTimer)
      if (hideTimer) clearTimeout(hideTimer)
    }
  }, [])

  if (hidden) return null

  return (
    <div
      className={`fixed inset-0 z-[1000] bg-bg flex flex-col justify-end p-6 md:p-10 transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        done ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      aria-hidden={done}
    >
      <div className="absolute top-6 md:top-10 left-6 md:left-10 flex items-center gap-3">
        <Logo size={48} priority />
      </div>

      <div className="absolute top-1/2 right-6 md:right-10 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-ink-subtle">
        <span>Calibrando ECU</span>
        <span className="w-1.5 h-1.5 bg-red rounded-full blink" />
      </div>

      <div className="flex items-baseline justify-between gap-6 md:gap-10">
        <div className="preloader-bar flex-1 h-8 md:h-12 bg-red rounded-sm" />
        <div className="font-sans font-light text-[clamp(52px,9vw,136px)] text-ink leading-[0.9] tracking-[-0.04em] tabular-nums">
          {String(count).padStart(2, '0')}%
        </div>
      </div>
    </div>
  )
}
