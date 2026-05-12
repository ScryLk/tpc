'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { useReveal } from '@/lib/hooks/useReveal'
import { useScrollProgress } from '@/lib/hooks/useScrollProgress'
import { HeroCar } from './HeroCar'

const CarScene = dynamic(() => import('./CarScene'), {
  ssr: false,
  loading: () => null,
})

export function Study() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const head = useReveal<HTMLDivElement>()
  const card1 = useReveal<HTMLDivElement>()
  const card2 = useReveal<HTMLDivElement>()
  const card3 = useReveal<HTMLDivElement>()
  const scrollProgress = useScrollProgress({ targetRef: sectionRef })

  return (
    <section ref={sectionRef} className="relative py-10 md:py-20 pb-12 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div
          ref={head.ref}
          className={`reveal ${head.inView ? 'in-view' : ''} text-center mb-10 md:mb-20`}
        >
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted mb-7">
            Estude o teu motor
          </div>
          <h2 className="font-sans font-medium text-display-lg max-w-[980px] mx-auto">
            Tudo o que mora dentro <em className="not-italic text-red italic font-normal">da sua ECU</em>, agora ao seu lado.
          </h2>
        </div>

        {/* Stage: floating cards + central car */}
        <div className="relative w-full aspect-[16/10] min-h-[280px] md:min-h-[400px] flex items-center justify-center">

          {/* Card: Diagnóstico (top-right) */}
          <article
            ref={card1.ref}
            className={`reveal ${card1.inView ? 'in-view' : ''} absolute top-[4%] right-[2%] z-[5] w-[240px] p-5 rounded-2xl bg-bg-surface border border-line shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] hidden md:block`}
          >
            <div className="w-1.5 h-1.5 bg-red rounded-full mb-3" />
            <div className="w-full h-[110px] bg-bg-elevated rounded-xl mb-4 overflow-hidden">
              <svg viewBox="0 0 240 110" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <rect width="240" height="110" fill="#141414" />
                <rect x="92" y="12" width="56" height="92" rx="9" fill="#000" stroke="#2a2a30" strokeWidth="1" />
                <rect x="100" y="22" width="40" height="6" rx="2" fill="rgba(255,255,255,0.15)" />
                <rect x="100" y="34" width="30" height="4" rx="1" fill="#e1261c" />
                <rect x="100" y="42" width="40" height="3" rx="1" fill="rgba(255,255,255,0.2)" />
                <rect x="100" y="48" width="40" height="3" rx="1" fill="rgba(255,255,255,0.2)" />
                <rect x="100" y="54" width="32" height="3" rx="1" fill="rgba(255,255,255,0.2)" />
                <text x="120" y="92" fill="#e1261c" fontFamily="Geist" fontSize="12" fontWeight="700" textAnchor="middle">86%</text>
              </svg>
            </div>
            <h3 className="font-sans font-medium text-[15px] tracking-tight leading-tight mb-2">
              Diagnóstico em tempo real
            </h3>
            <p className="text-[12.5px] text-ink-muted leading-relaxed">
              Veja todos os sensores do motor pelo app a qualquer momento, sem voltar pra oficina.
            </p>
          </article>

          {/* Card: Mapa Stage (bottom-left) */}
          <article
            ref={card2.ref}
            className={`reveal ${card2.inView ? 'in-view' : ''} delay-1 absolute bottom-[6%] left-[2%] z-[5] w-[240px] p-5 rounded-2xl bg-bg-surface border border-line shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] hidden md:block`}
          >
            <div className="w-1.5 h-1.5 bg-red rounded-full mb-3" />
            <div className="w-full h-[110px] bg-bg-elevated rounded-xl mb-4 overflow-hidden">
              <svg viewBox="0 0 240 110" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <rect width="240" height="110" fill="#141414" />
                <path d="M 20 90 Q 80 88 110 70 T 200 30" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                <path d="M 20 95 Q 80 92 110 80 T 200 55" fill="none" stroke="#e1261c" strokeWidth="2" />
                <line x1="20" y1="20" x2="20" y2="98" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="20" y1="98" x2="220" y2="98" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <text x="178" y="22" fill="#e1261c" fontFamily="Geist Mono" fontSize="9" fontWeight="500">+25%</text>
                <text x="180" y="48" fill="rgba(255,255,255,0.4)" fontFamily="Geist Mono" fontSize="8">stock</text>
              </svg>
            </div>
            <h3 className="font-sans font-medium text-[15px] tracking-tight leading-tight mb-2">
              Mapa próprio Stage 1/2/3
            </h3>
            <p className="text-[12.5px] text-ink-muted leading-relaxed">
              Calibração desenvolvida sobre o arquivo do seu motor, dentro da margem do fabricante.
            </p>
          </article>

          {/* Card: OBD-II (mid-right) */}
          <article
            ref={card3.ref}
            className={`reveal ${card3.inView ? 'in-view' : ''} delay-2 absolute top-1/2 -translate-y-1/2 right-0 z-[5] w-[240px] p-5 rounded-2xl bg-bg-surface border border-line shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] hidden lg:block`}
          >
            <div className="w-1.5 h-1.5 bg-red rounded-full mb-3" />
            <div className="w-full h-[110px] bg-bg-elevated rounded-xl mb-4 overflow-hidden">
              <svg viewBox="0 0 240 110" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <rect width="240" height="110" fill="#141414" />
                <g transform="translate(60, 18)">
                  <rect x="0" y="0" width="120" height="74" rx="6" fill="#000" />
                  <rect x="10" y="10" width="100" height="20" rx="2" fill="#1f1f24" />
                  <g fill="#3a3a40">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <rect key={i} x={14 + i * 10} y={14} width={6} height={3} />
                    ))}
                  </g>
                  <circle cx="60" cy="50" r="3" fill="#e1261c" />
                  <text x="60" y="68" fill="rgba(255,255,255,0.5)" fontFamily="Geist Mono" fontSize="6" textAnchor="middle">OBD-II</text>
                </g>
              </svg>
            </div>
            <h3 className="font-sans font-medium text-[15px] tracking-tight leading-tight mb-2">
              Plug-and-go via OBD-II
            </h3>
            <p className="text-[12.5px] text-ink-muted leading-relaxed">
              Sem furar fiação. O carro sai do mesmo jeito que entrou, só com mapa novo.
            </p>
          </article>

          {/* Mobile: SVG fallback (avoids WebGL/FBX/HDR overhead on small devices) */}
          <div className="absolute inset-0 z-[1] flex items-center justify-center px-4 md:hidden" style={{ opacity: 0.7 }}>
            <HeroCar />
          </div>

          {/* md+: R3F 3D scene */}
          <div className="absolute inset-0 z-[1] hidden md:block">
            <CarScene scrollProgress={scrollProgress} />
          </div>
        </div>
      </div>
    </section>
  )
}
