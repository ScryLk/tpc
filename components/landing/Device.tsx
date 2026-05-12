'use client'

import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { useReveal } from '@/lib/hooks/useReveal'

type Screen = {
  badge: string
  format: (tick: number) => string
}

const SCREENS: Screen[] = [
  {
    badge: 'LIVE',
    format: (t) =>
      `RPM ${Math.round(2400 + Math.sin(t * 0.07) * 80 + (t % 3) * 5)} • BOOST ${(1.35 + Math.sin(t * 0.05) * 0.1).toFixed(2)}`,
  },
  {
    badge: 'BOOST',
    format: (t) =>
      `${(1.32 + Math.sin(t * 0.08) * 0.18).toFixed(2)} bar • PEAK 1.62`,
  },
  {
    badge: 'AFR',
    format: (t) =>
      `λ ${(0.94 + Math.sin(t * 0.06) * 0.04).toFixed(2)} • TGT 0.92`,
  },
  {
    badge: 'TIMING',
    format: (t) =>
      `+${(5.5 + Math.sin(t * 0.04) * 1.2).toFixed(1)}° • KNOCK 0`,
  },
]

export function Device() {
  const text = useReveal<HTMLDivElement>()
  const visual = useReveal<HTMLDivElement>()

  const [screenIdx, setScreenIdx] = useState(0)
  const [tick, setTick] = useState(0)
  const [rotation, setRotation] = useState(0)
  const isDragging = useRef(false)
  const dragStartX = useRef(0)

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 90)
    return () => clearInterval(id)
  }, [])

  const screen = SCREENS[screenIdx]
  const valueText = screen.format(tick)

  const prev = () =>
    setScreenIdx((i) => (i - 1 + SCREENS.length) % SCREENS.length)
  const next = () => setScreenIdx((i) => (i + 1) % SCREENS.length)

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    isDragging.current = true
    dragStartX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    const delta = (e.clientX - dragStartX.current) * 0.35
    setRotation(Math.max(-32, Math.min(32, delta)))
  }
  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    isDragging.current = false
    setRotation(0)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <section className="pt-16 md:pt-36 pb-12 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-center">
          <div ref={text.ref} className={`reveal ${text.inView ? 'in-view' : ''}`}>
            <h2 className="font-sans font-medium text-display-md mb-5 md:mb-7">
              Sem furo. Sem solda. <em className="not-italic text-red italic font-normal">Sem improviso.</em>
            </h2>
            <p className="text-[15px] md:text-base text-ink-muted leading-relaxed max-w-[440px] mb-7 md:mb-9">
              Reprogramação via porta OBD-II, do mesmo jeito que a montadora atualiza o software de fábrica. Backup do mapa original sempre salvo antes de qualquer alteração.
            </p>
            <ul className="flex flex-col gap-3.5">
              {[
                'Compatível com veículos a partir de 1996',
                'Backup integral da ECU antes e depois',
                'Reversível a qualquer momento, sem perda de dados',
                'Garantia de 12 meses sobre a calibração',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="w-1.5 h-1.5 bg-red rounded-full flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            ref={visual.ref}
            className={`reveal ${visual.inView ? 'in-view' : ''} delay-1 relative aspect-[4/3] bg-bg-surface rounded-3xl overflow-hidden flex items-center justify-center border border-line touch-none cursor-grab active:cursor-grabbing select-none`}
            style={{ perspective: '900px' }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div
              className="flex items-center justify-center w-full h-full"
              style={{
                transform: `rotateY(${rotation}deg)`,
                transition: isDragging.current
                  ? 'none'
                  : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
                transformStyle: 'preserve-3d',
              }}
            >
              <svg viewBox="0 0 320 240" className="w-3/5 max-w-[320px]">
                <defs>
                  <linearGradient id="obdBody" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2a2a30" />
                    <stop offset="100%" stopColor="#0c0c10" />
                  </linearGradient>
                </defs>
                <rect x="40" y="40" width="200" height="140" rx="14" fill="url(#obdBody)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <rect x="60" y="62" width="160" height="50" rx="4" fill="#000" />
                <text x="76" y="86" fill="#e1261c" fontFamily="Geist Mono" fontSize="11" fontWeight="500">
                  {screen.badge}
                </text>
                <text x="76" y="100" fill="rgba(255,255,255,0.8)" fontFamily="Geist Mono" fontSize="9">
                  {valueText}
                </text>
                <rect x="60" y="140" width="160" height="20" rx="2" fill="#1f1f24" />
                <g>
                  {Array.from({ length: 16 }).map((_, i) => {
                    const wavePos = (tick * 0.45) % 16
                    const dist = Math.abs(i - wavePos)
                    const active = dist < 2.5
                    return (
                      <rect
                        key={i}
                        x={66 + i * 10}
                        y={active ? 144 : 146}
                        width={4}
                        height={active ? 12 : 8}
                        fill={active ? '#e1261c' : '#3a3a40'}
                        opacity={active ? Math.max(0.4, 1 - dist * 0.3) : 1}
                      />
                    )
                  })}
                </g>
                <path d="M 140 180 Q 140 200 160 210 T 260 200" stroke="#0c0c10" strokeWidth="5" fill="none" strokeLinecap="round" />
                <circle cx="218" cy="56" r="3" fill="#e1261c">
                  <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite" />
                </circle>
              </svg>
            </div>

            <div className="drag-spin absolute bottom-6 right-6 w-[76px] h-[76px] border border-red rounded-full flex items-center justify-center font-mono text-[10px] tracking-wider text-red uppercase pointer-events-none">
              <span>DRAG ✦</span>
            </div>

            <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
              <button
                onClick={prev}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Tela anterior"
                className="w-10 h-10 border border-line-strong rounded-full grid place-items-center bg-bg/60 pointer-events-auto cursor-pointer transition-all hover:bg-bg hover:border-red hover:text-red text-ink"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={next}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Próxima tela"
                className="w-10 h-10 border border-line-strong rounded-full grid place-items-center bg-bg/60 pointer-events-auto cursor-pointer transition-all hover:bg-bg hover:border-red hover:text-red text-ink"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
