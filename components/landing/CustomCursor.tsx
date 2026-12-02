'use client'

import { useEffect, useRef, useState } from 'react'

type CursorMode = 'default' | 'pointer' | 'drag'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>('default')
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return
    setEnabled(true)

    let targetX = -100
    let targetY = -100
    let curX = -100
    let curY = -100
    let rafId = 0
    let running = false
    let currentMode: CursorMode = 'default'
    let isVis = false

    function tick() {
      const dx = targetX - curX
      const dy = targetY - curY
      curX += dx * 0.28
      curY += dy * 0.28

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(tick)
      } else {
        running = false
      }
    }

    const startLoop = () => {
      if (!running) {
        running = true
        rafId = requestAnimationFrame(tick)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      targetX = e.clientX
      targetY = e.clientY
      if (!isVis) {
        isVis = true
        curX = targetX
        curY = targetY
        setVisible(true)
      }

      const el = e.target as HTMLElement | null
      if (el) {
        let nextMode: CursorMode = 'default'
        if (el.closest('a, button, input, select, textarea, summary, [role="button"]')) {
          nextMode = 'pointer'
        } else if (el.closest('[data-cursor="drag"]')) {
          nextMode = 'drag'
        }
        if (nextMode !== currentMode) {
          currentMode = nextMode
          setMode(nextMode)
        }
      }

      startLoop()
    }

    const onLeave = () => {
      isVis = false
      setVisible(false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!enabled) return null

  const showCursor = visible && mode !== 'pointer'

  const sizeClass =
    mode === 'drag'
      ? 'w-16 h-16 bg-red/90 border border-red text-ink shadow-[0_10px_28px_-6px_rgba(225,38,28,0.6)]'
      : 'w-3 h-3 bg-transparent border border-ink/45 mix-blend-difference'

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`custom-cursor hidden md:flex items-center justify-center ${sizeClass} ${
        showCursor ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {mode === 'drag' && (
        <span className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase select-none">
          DRAG
        </span>
      )}
    </div>
  )
}
