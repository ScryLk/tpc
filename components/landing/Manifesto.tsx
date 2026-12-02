'use client'

import { useEffect, useRef } from 'react'
import { stageState, subscribeScrollFrame } from '@/lib/stage-store'
import { useReveal } from '@/lib/hooks/useReveal'

const MANIFESTO_TEXT =
  'Seu motor sai da fábrica limitado por regras globais de combustível, emissões e mercado. Nós lemos o arquivo original da sua ECU, calibramos cada curva no dinamômetro e devolvemos o carro que a engenharia construiu para entregar.'

const WORDS = MANIFESTO_TEXT.split(' ')

const PILLARS = [
  { value: '+3.000', label: 'Veículos calibrados em dinamômetro' },
  { value: '100%', label: 'Mapa desenvolvido sobre o arquivo original' },
  { value: '12 meses', label: 'Garantia integral e backup reversível' },
]

export function Manifesto() {
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const pillarsReveal = useReveal<HTMLDivElement>()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = '1'
      })
      return
    }

    let lastNorm = -1

    return subscribeScrollFrame(() => {
      const p = stageState.sectionProgress.manifesto
      const norm = Math.max(0, Math.min(1, (p - 0.16) / 0.52))
      if (Math.abs(norm - lastNorm) < 0.004) return
      lastNorm = norm

      const total = WORDS.length
      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i]
        if (!el) continue
        const wordPos = i / total
        const intensity = Math.max(0, Math.min(1, (norm - wordPos) * 8 + 0.15))
        el.style.opacity = (0.16 + intensity * 0.84).toFixed(2)
      }
    })
  }, [])

  return (
    <section
      id="manifesto"
      className="relative z-[5] py-24 md:py-44 border-t border-line"
      style={{
        background:
          'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.82) 50%, rgba(0,0,0,0.68) 100%)',
      }}
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-red mb-8 md:mb-10">
          Engenharia sem improviso
        </div>

        <p className="font-sans font-normal text-[clamp(26px,3.8vw,54px)] leading-[1.18] tracking-[-0.03em] text-ink">
          {WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              ref={(el) => {
                wordRefs.current[idx] = el
              }}
              className="inline-block mr-[0.26em]"
              style={{ opacity: 0.18 }}
            >
              {word}
            </span>
          ))}
        </p>

        <div
          ref={pillarsReveal.ref}
          className={`reveal ${pillarsReveal.inView ? 'in-view' : ''} grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 mt-16 md:mt-24 pt-10 border-t border-line`}
        >
          {PILLARS.map((item) => (
            <div key={item.label}>
              <div className="font-sans font-medium text-3xl md:text-4xl tracking-tight text-ink tabular-nums mb-2">
                {item.value}
              </div>
              <div className="text-sm text-ink-muted leading-relaxed">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
