'use client'

import { useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { useReveal } from '@/lib/hooks/useReveal'
import { stageState } from '@/lib/stage-store'

export function Study() {
  const head = useReveal<HTMLDivElement>()
  const card1 = useReveal<HTMLDivElement>()
  const card2 = useReveal<HTMLDivElement>()
  const card3 = useReveal<HTMLDivElement>()

  const isDragging = useRef(false)
  const lastX = useRef(0)

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    isDragging.current = true
    stageState.isDraggingCar = true
    lastX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    const dx = e.clientX - lastX.current
    lastX.current = e.clientX
    stageState.dragYaw += dx * 0.008
  }

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    isDragging.current = false
    stageState.isDraggingCar = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <section
      id="estudo"
      className="relative z-[5] scroll-mt-24 pt-20 pb-20 lg:pt-24 lg:pb-32 lg:min-h-[104vh] flex flex-col justify-between"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 w-full">
        <div
          ref={head.ref}
          className={`reveal ${head.inView ? 'in-view' : ''} text-center mb-8 lg:mb-14`}
        >
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted mb-5">
            Estude o teu motor
          </div>
          <h2 className="font-sans font-normal text-display-lg max-w-[980px] mx-auto">
            Tudo o que mora dentro{' '}
            <em className="editorial-accent text-red">da sua ECU</em>, agora ao seu lado.
          </h2>
        </div>

        {/* Interactive orbital stage over the persistent 3D Ferrari (lg+) */}
        <div
          data-cursor="drag"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative w-full min-h-[320px] lg:min-h-[560px] flex items-center justify-center touch-pan-y select-none lg:cursor-grab lg:active:cursor-grabbing"
        >
          {/* Card 1: Diagnóstico (top-right) */}
          <article
            ref={card1.ref}
            className={`reveal ${card1.inView ? 'in-view' : ''} glass-chip absolute top-[4%] right-[1%] z-[5] w-[250px] p-5 rounded-2xl hidden lg:block pointer-events-auto`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-1.5 h-1.5 bg-red rounded-full blink" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
                LIVE TELEMETRY
              </span>
            </div>
            <div className="w-full h-[92px] bg-bg/70 rounded-xl mb-3.5 overflow-hidden border border-line">
              <svg viewBox="0 0 240 92" className="w-full h-full">
                <path
                  d="M 12 64 L 48 64 L 62 32 L 76 74 L 94 22 L 112 64 L 154 64 L 170 40 L 184 68 L 202 26 L 228 64"
                  fill="none"
                  stroke="#e1261c"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={100}
                  className="svg-draw"
                />
                <text x="16" y="20" fill="rgba(255,255,255,0.45)" fontFamily="Geist Mono" fontSize="9">
                  KNOCK 0.0° · AFR 12.6
                </text>
              </svg>
            </div>
            <h3 className="font-sans font-medium text-[15px] tracking-tight leading-tight mb-1.5">
              Diagnóstico em tempo real
            </h3>
            <p className="text-[12.5px] text-ink-muted leading-relaxed">
              Leitura de todos os sensores críticos antes, durante e depois da calibração.
            </p>
          </article>

          {/* Card 2: Mapa Stage (bottom-left) */}
          <article
            ref={card2.ref}
            className={`reveal ${card2.inView ? 'in-view' : ''} delay-1 glass-chip absolute bottom-[6%] left-[1%] z-[5] w-[250px] p-5 rounded-2xl hidden lg:block pointer-events-auto`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-1.5 h-1.5 bg-red rounded-full" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
                DYNO CURVE
              </span>
            </div>
            <div className="w-full h-[92px] bg-bg/70 rounded-xl mb-3.5 overflow-hidden border border-line">
              <svg viewBox="0 0 240 92" className="w-full h-full">
                <path
                  d="M 20 78 Q 85 74 125 56 T 218 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.8"
                />
                <path
                  d="M 20 82 Q 85 70 125 42 T 218 14"
                  fill="none"
                  stroke="#e1261c"
                  strokeWidth="2.2"
                  pathLength={100}
                  className="svg-draw"
                />
                <text x="176" y="18" fill="#e1261c" fontFamily="Geist Mono" fontSize="9" fontWeight="500">
                  +25% cv
                </text>
                <text x="176" y="42" fill="rgba(255,255,255,0.4)" fontFamily="Geist Mono" fontSize="8">
                  stock
                </text>
              </svg>
            </div>
            <h3 className="font-sans font-medium text-[15px] tracking-tight leading-tight mb-1.5">
              Mapa próprio Stage 1/2/3
            </h3>
            <p className="text-[12.5px] text-ink-muted leading-relaxed">
              Calibração sob medida sobre o arquivo da sua ECU, dentro da margem do fabricante.
            </p>
          </article>

          {/* Card 3: OBD-II (bottom-right) */}
          <article
            ref={card3.ref}
            className={`reveal ${card3.inView ? 'in-view' : ''} delay-2 glass-chip absolute bottom-[6%] right-[1%] z-[5] w-[240px] p-5 rounded-2xl hidden lg:block pointer-events-auto`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-1.5 h-1.5 bg-red rounded-full" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
                OBD-II DIRECT
              </span>
            </div>
            <h3 className="font-sans font-medium text-[15px] tracking-tight leading-tight mb-1.5">
              Plug-and-go sem solda
            </h3>
            <p className="text-[12.5px] text-ink-muted leading-relaxed">
              Sem abrir chicote nem cortar fiação. Backup salvo e reversível a qualquer momento.
            </p>
          </article>

          {/* Subtle drag hint pill */}
          <div className="hidden lg:flex absolute bottom-2 left-1/2 -translate-x-1/2 items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-bg/65 backdrop-blur-md font-mono text-[10px] tracking-[0.16em] uppercase text-ink-muted pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-red" />
            <span>Arraste para girar a Ferrari 458</span>
          </div>

          {/* Mobile & tablet open 360 live 3D Ferrari stage + clean responsive card grid */}
          <div className="w-full lg:hidden flex flex-col gap-6">
            <div className="h-[230px] sm:h-[290px] w-full flex items-end justify-center pb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-bg/70 backdrop-blur-sm font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                <span>Arraste para girar em 3D</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: 'Diagnóstico em tempo real',
                  desc: 'Leitura completa de sensores críticos antes e depois da calibração.',
                },
                {
                  title: 'Mapa próprio Stage 1/2/3',
                  desc: 'Calibração sob medida sobre o arquivo original da sua ECU.',
                },
                {
                  title: 'Plug-and-go via OBD-II',
                  desc: 'Sem furar fiação. Backup integral salvo e reversível.',
                },
              ].map((c) => (
                <div key={c.title} className="glass-chip rounded-2xl p-5">
                  <div className="w-1.5 h-1.5 bg-red rounded-full mb-3" />
                  <h3 className="font-sans font-medium text-base mb-1.5">{c.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
