'use client'

import { useEffect, useRef, useState } from 'react'
import { setActiveChapter, stageState, subscribeScrollFrame } from '@/lib/stage-store'

type Chapter = {
  id: string
  kicker: string
  metric: string
  metricUnit: string
  titleLead: string
  titleAccent: string
  desc: string
  accent: string
  cameraLabel: string
  chartType: 'torque' | 'power' | 'efficiency' | 'obd'
}

const CHAPTERS: Chapter[] = [
  {
    id: 'torque',
    kicker: '01 / Torque em baixa',
    metric: '+30',
    metricUnit: '%',
    titleLead: 'Resposta imediata no ',
    titleAccent: 'primeiro toque.',
    desc: 'Ultrapassagem deixa de ser drama e retomada deixa de ser espera. O pico de torque chega mais cedo e se sustenta limpo sem trancos no câmbio.',
    accent: '#e1261c',
    cameraLabel: 'FRONT 3/4 · AERO STANCE',
    chartType: 'torque',
  },
  {
    id: 'power',
    kicker: '02 / Potência linear',
    metric: '+25',
    metricUnit: '%',
    titleLead: 'Curva cheia até a ',
    titleAccent: 'redline.',
    desc: 'Sem buraco na média rotação e sem corte precoce na alta. Cada tabela de ignição, pressão e mistura é validada em dinamômetro.',
    accent: '#ff4d2e',
    cameraLabel: 'SIDE PROFILE · DYNO PULL',
    chartType: 'power',
  },
  {
    id: 'efficiency',
    kicker: '03 / Eficiência térmica',
    metric: '−15',
    metricUnit: '%',
    titleLead: 'Mais autonomia com ',
    titleAccent: 'pé mais leve.',
    desc: 'Com mais torque disponível em giros menores, o motor trabalha folgado em velocidade de cruzeiro, reduzindo consumo real na estrada.',
    accent: '#f59e0b',
    cameraLabel: 'REAR 3/4 · EXHAUST & LED',
    chartType: 'efficiency',
  },
  {
    id: 'safety',
    kicker: '04 / Margem de fábrica',
    metric: '100',
    metricUnit: '%',
    titleLead: 'Backup salvo e ',
    titleAccent: 'reversível.',
    desc: 'Toda leitura e gravação é feita dentro dos limites térmicos e mecânicos da montadora, com cópia do arquivo original guardada no seu histórico.',
    accent: '#38bdf8',
    cameraLabel: 'OVERHEAD · ECU ARCHITECTURE',
    chartType: 'obd',
  },
]

function ChapterChart({ type, accent }: { type: Chapter['chartType']; accent: string }) {
  if (type === 'torque') {
    return (
      <svg viewBox="0 0 320 96" className="w-full h-24 overflow-visible">
        <line x1="10" y1="84" x2="310" y2="84" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path
          d="M 14 78 C 65 76, 110 52, 180 44 C 240 38, 278 46, 306 58"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.6"
        />
        <path
          d="M 14 76 C 55 58, 95 20, 175 16 C 238 14, 278 24, 306 38"
          fill="none"
          stroke={accent}
          strokeWidth="2.4"
          pathLength={100}
          className="svg-draw active"
        />
        <text x="14" y="14" fill="rgba(255,255,255,0.45)" fontFamily="Geist Mono" fontSize="9">
          TORQUE (KGFM) · 1.500 → 7.000 RPM
        </text>
      </svg>
    )
  }

  if (type === 'power') {
    return (
      <svg viewBox="0 0 320 96" className="w-full h-24 overflow-visible">
        <line x1="10" y1="84" x2="310" y2="84" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path
          d="M 14 82 Q 110 72 190 48 T 306 30"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.6"
        />
        <path
          d="M 14 82 Q 105 64 185 32 T 306 8"
          fill="none"
          stroke={accent}
          strokeWidth="2.4"
          pathLength={100}
          className="svg-draw active"
        />
        <text x="14" y="14" fill="rgba(255,255,255,0.45)" fontFamily="Geist Mono" fontSize="9">
          POTÊNCIA (CV) · CURVA LINEAR DE DINAMÔMETRO
        </text>
      </svg>
    )
  }

  if (type === 'efficiency') {
    return (
      <div className="flex items-end gap-2 h-24 pt-6">
        {[42, 48, 55, 62, 74, 82, 90, 96, 88, 92].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm transition-all duration-500"
            style={{
              height: `${h}%`,
              backgroundColor: i >= 5 ? accent : 'rgba(255,255,255,0.16)',
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <svg viewBox="0 0 320 96" className="w-full h-24 overflow-visible">
      <line x1="10" y1="84" x2="310" y2="84" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <path
        d="M 14 54 L 60 54 L 78 24 L 96 72 L 116 32 L 138 54 L 188 54 L 206 20 L 226 68 L 246 34 L 266 54 L 306 54"
        fill="none"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        className="svg-draw active"
      />
      <text x="14" y="14" fill="rgba(255,255,255,0.45)" fontFamily="Geist Mono" fontSize="9">
        CAN-BUS / OBD-II · CHECKSUM VERIFICADO
      </text>
    </svg>
  )
}

export function PerformanceChapters() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const activeIdxRef = useRef(0)

  useEffect(() => {
    let secTop = 0
    let secHeight = 1
    let vh = window.innerHeight

    const measure = () => {
      const el = sectionRef.current
      if (!el) return
      vh = window.innerHeight
      const rect = el.getBoundingClientRect()
      secTop = rect.top + window.scrollY
      secHeight = rect.height
    }

    measure()
    window.addEventListener('resize', measure, { passive: true })

    const unsub = subscribeScrollFrame(() => {
      if (window.innerWidth < 1024) return
      const relTop = secTop - stageState.scrollY
      const relBottom = relTop + secHeight
      if (relTop <= vh * 0.6 && relBottom >= vh * 0.4) {
        const scrollable = Math.max(1, secHeight - vh)
        const progress = Math.max(0, Math.min(0.9999, -relTop / scrollable))
        const idx = Math.min(CHAPTERS.length - 1, Math.floor(progress * CHAPTERS.length))
        if (idx !== activeIdxRef.current) {
          activeIdxRef.current = idx
          setActiveIdx(idx)
          setActiveChapter(idx, CHAPTERS[idx].accent)
        }
      }
    })

    return () => {
      window.removeEventListener('resize', measure)
      unsub()
    }
  }, [])

  const selectChapter = (idx: number) => {
    activeIdxRef.current = idx
    setActiveIdx(idx)
    setActiveChapter(idx, CHAPTERS[idx].accent)

    // Scroll gently to the matching slice of the pinned band on desktop
    const el = sectionRef.current
    if (el && window.innerWidth >= 1024) {
      const top = el.offsetTop
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const targetY = top + (idx / CHAPTERS.length) * scrollable + 20
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }

  const current = CHAPTERS[activeIdx]

  return (
    <section
      id="ganhos"
      ref={sectionRef}
      className="relative z-[5] scroll-mt-24 lg:min-h-[340vh]"
    >
      {/* Keep legacy anchor #numeros working seamlessly */}
      <span id="numeros" className="block absolute top-0" />

      {/* Desktop (lg+) pinned sticky viewport */}
      <div className="hidden lg:flex sticky top-0 h-screen items-center">
        <div className="max-w-[1440px] mx-auto px-10 w-full grid grid-cols-[minmax(0,500px)_1fr] gap-12 items-center">
          <div className="glass-chip rounded-3xl p-8 lg:p-10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span
                className="font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-500"
                style={{ color: current.accent }}
              >
                {current.kicker}
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
                {current.cameraLabel}
              </span>
            </div>

            <div className="font-sans font-medium text-[clamp(64px,6.5vw,108px)] leading-[0.88] tracking-[-0.05em] flex items-baseline gap-1 mb-5 tabular-nums">
              <span style={{ color: current.accent }}>{current.metric}</span>
              <span className="text-[0.34em] text-ink-muted">{current.metricUnit}</span>
            </div>

            <h2 className="font-sans font-normal text-[clamp(26px,2.8vw,40px)] leading-[1.08] tracking-[-0.025em] mb-4">
              {current.titleLead}
              <em className="editorial-accent" style={{ color: current.accent }}>
                {current.titleAccent}
              </em>
            </h2>

            <p className="text-[14.5px] text-ink-muted leading-relaxed mb-7">
              {current.desc}
            </p>

            <div className="rounded-2xl bg-bg/70 border border-line p-4 mb-7">
              <ChapterChart key={current.id} type={current.chartType} accent={current.accent} />
            </div>

            {/* Expanding chapter indicators (Orbit-style #dots) */}
            <div className="flex items-center gap-2.5">
              {CHAPTERS.map((ch, idx) => {
                const isOn = idx === activeIdx
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(idx)}
                    aria-label={ch.kicker}
                    className="h-2 rounded-full transition-all duration-500 cursor-pointer"
                    style={{
                      width: isOn ? '44px' : '16px',
                      backgroundColor: isOn ? ch.accent : 'rgba(255,255,255,0.2)',
                    }}
                  />
                )
              })}
              <span className="ml-auto font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
                {String(activeIdx + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right column intentionally open so the persistent 3D Ferrari shines */}
          <div className="flex flex-col items-end justify-end h-full pb-8 pointer-events-none">
            <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink/40">
              {stageState.activeSection === 'chapters' ? 'Role para alternar capítulos' : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & tablet clean responsive grid */}
      <div className="lg:hidden px-5 md:px-10 py-16 md:py-20 max-w-[1000px] mx-auto">
        <div className="mb-8">
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-red mb-3">
            Os números mudam
          </div>
          <h2 className="font-sans font-normal text-display-lg">
            Médias aferidas em{' '}
            <em className="editorial-accent text-red">dinamômetro.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => (
            <div key={ch.id} className="glass-chip rounded-2xl p-6">
              <div
                className="font-mono text-[10px] tracking-[0.16em] uppercase mb-3"
                style={{ color: ch.accent }}
              >
                {ch.kicker}
              </div>
              <div className="font-sans font-medium text-5xl tracking-tight tabular-nums mb-3">
                <span style={{ color: ch.accent }}>{ch.metric}</span>
                <span className="text-xl text-ink-muted ml-1">{ch.metricUnit}</span>
              </div>
              <h3 className="font-sans text-xl mb-2">
                {ch.titleLead}
                <em className="editorial-accent" style={{ color: ch.accent }}>
                  {ch.titleAccent}
                </em>
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">{ch.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
