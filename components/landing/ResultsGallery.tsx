'use client'

import { useEffect, useRef, useState } from 'react'

type CaseStudy = {
  code: string
  vehicle: string
  stage: string
  stockHp: number
  tunedHp: number
  stockTorque: number
  tunedTorque: number
  gainPct: string
  note: string
}

const CASES: CaseStudy[] = [
  {
    code: 'CASE 01',
    vehicle: 'Lamborghini Huracán EVO',
    stage: 'Stage 1 · V10 5.2',
    stockHp: 610,
    tunedHp: 670,
    stockTorque: 60,
    tunedTorque: 68,
    gainPct: '+60 cv',
    note: 'Acelerador mais direto na saída de curva, sem alteração de hardware e garantia intacta.',
  },
  {
    code: 'CASE 02',
    vehicle: 'Ferrari 458 Spider',
    stage: 'Stage 2 · V8 4.5',
    stockHp: 570,
    tunedHp: 668,
    stockTorque: 55,
    tunedTorque: 69,
    gainPct: '+98 cv',
    note: 'Calibração sob medida para escape esportivo com entrega limpa até 9.000 RPM.',
  },
  {
    code: 'CASE 03',
    vehicle: 'Porsche 911 Carrera S',
    stage: 'Stage 1 · 3.0 Biturbo',
    stockHp: 450,
    tunedHp: 535,
    stockTorque: 54,
    tunedTorque: 66,
    gainPct: '+85 cv',
    note: 'Pressão de turbo otimizada em média rotação com leitura via OBD-II sem abrir central.',
  },
  {
    code: 'CASE 04',
    vehicle: 'BMW M3 Competition G80',
    stage: 'Stage 1 · S58 3.0',
    stockHp: 510,
    tunedHp: 615,
    stockTorque: 66,
    tunedTorque: 79,
    gainPct: '+105 cv',
    note: 'Mapa de rua e pista com controle térmico rigoroso e retomadas imediatas em qualquer marcha.',
  },
  {
    code: 'CASE 05',
    vehicle: 'VW Golf GTI Mk8',
    stage: 'Stage 2 · EA888 2.0 TSI',
    stockHp: 245,
    tunedHp: 335,
    stockTorque: 37,
    tunedTorque: 51,
    gainPct: '+90 cv',
    note: 'Calibração combinada de motor e câmbio DSG com trocas mais rápidas e zero patinação.',
  },
]

export function ResultsGallery() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const syncBounds = () => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  useEffect(() => {
    syncBounds()
    window.addEventListener('resize', syncBounds, { passive: true })
    return () => window.removeEventListener('resize', syncBounds)
  }, [])

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.querySelector('article')
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 420
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section
      id="resultados"
      className="relative z-[10] scroll-mt-24 bg-bg border-t border-line py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 w-full mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-red mb-3">
            Resultados reais em dinamômetro
          </div>
          <h2 className="font-sans font-normal text-display-md">
            Números que saem da{' '}
            <em className="editorial-accent text-red">oficina pra pista.</em>
          </h2>
        </div>

        {/* Liquid Glass carousel navigation arrows */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Projeto anterior"
            className="lg-icon w-11 h-11 rounded-full grid place-items-center cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
          >
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Próximo projeto"
            className="lg-icon w-11 h-11 rounded-full grid place-items-center cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
          >
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={syncBounds}
        className="flex gap-5 px-5 md:px-10 max-w-[1440px] mx-auto overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-2"
      >
        {CASES.map((item) => {
          const ratio = Math.min(100, Math.round((item.stockHp / item.tunedHp) * 100))
          return (
            <article
              key={item.code}
              className="snap-start shrink-0 w-[85vw] sm:w-[380px] lg:w-[410px] rounded-3xl bg-bg-surface border border-line p-7 flex flex-col justify-between hover:border-line-strong transition-colors"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase mb-6">
                  <span className="text-ink-subtle">{item.code}</span>
                  <span className="text-red px-2.5 py-1 rounded-full bg-red-soft">
                    {item.gainPct}
                  </span>
                </div>

                <h3 className="font-sans font-medium text-2xl tracking-tight mb-1.5">
                  {item.vehicle}
                </h3>
                <div className="font-mono text-[11px] tracking-wider uppercase text-ink-muted mb-6">
                  {item.stage}
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between font-mono text-[10px] text-ink-subtle uppercase">
                    <span>Original · {item.stockHp} cv</span>
                    <span className="text-red">TPC · {item.tunedHp} cv</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg-elevated overflow-hidden flex">
                    <div
                      className="h-full bg-ink/30"
                      style={{ width: `${ratio}%` }}
                    />
                    <div
                      className="h-full bg-red"
                      style={{ width: `${100 - ratio}%` }}
                    />
                  </div>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed mb-6">
                  {item.note}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-line font-mono text-xs tabular-nums">
                <div>
                  <div className="text-[10px] text-ink-subtle uppercase mb-1">Potência</div>
                  <div>
                    <span className="text-ink-muted">{item.stockHp}</span>
                    <span className="text-ink-subtle mx-1.5">→</span>
                    <span className="text-red font-medium">{item.tunedHp} cv</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-ink-subtle uppercase mb-1">Torque</div>
                  <div>
                    <span className="text-ink-muted">{item.stockTorque}</span>
                    <span className="text-ink-subtle mx-1.5">→</span>
                    <span className="text-red font-medium">{item.tunedTorque} kgfm</span>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
