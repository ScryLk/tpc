'use client'

import Link from 'next/link'
import { BUSINESS } from '@/lib/business'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative z-[5] min-h-[100svh] lg:min-h-[106vh] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-28 pb-24 overflow-hidden"
    >
      {/* Subtle top vignette for crisp headline contrast over live 3D Ferrari studio */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[56%] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Top headline and CTAs */}
      <div className="relative z-[4] max-w-[1440px] mx-auto px-5 md:px-10 w-full text-center">
        <div className="fade-up delay-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-line bg-bg/60 backdrop-blur-md font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-ink/70 mb-6 md:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-red blink" />
          <span>Reprogramação de ECU certificada</span>
        </div>

        <h1 className="font-sans font-normal text-display-xl mb-5 md:mb-6">
          <span className="title-line delay-1">
            <span>A potência não tava</span>
          </span>
          <span className="title-line delay-2">
            <span>
              perdida. Tava{' '}
              <em className="editorial-accent text-red">trancada</em>.
            </span>
          </span>
        </h1>

        <p className="fade-up delay-2 max-w-[500px] mx-auto mb-7 md:mb-9 text-[15px] md:text-[16px] text-ink/65 leading-relaxed">
          Mapas calibrados sob medida pra cada motor. Sem chip de gambiarra, sem promessa que o dinamômetro não comprova.
        </p>

        <div className="fade-up delay-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 max-w-[320px] sm:max-w-none mx-auto">
          <Link
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lg-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium whitespace-nowrap"
          >
            <span>Falar no WhatsApp</span>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>

          <a
            href="#contato-form"
            className="lg-btn inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-medium whitespace-nowrap"
          >
            <span>Entrar em contato</span>
          </a>
        </div>

        {/* Open lower studio breathing room on mobile/tablet so live 3D Ferrari shines cleanly below CTAs */}
        <div aria-hidden="true" className="lg:hidden h-[220px] sm:h-[280px] pointer-events-none" />
      </div>

      {/* Floating Orbit-style live glass telemetry chips flanking the 3D Ferrari (desktop) */}
      <div className="relative z-[4] max-w-[1440px] mx-auto px-5 md:px-10 w-full mt-auto pt-10 md:pt-16">
        <div className="hidden lg:flex items-end justify-between gap-6 mb-5 pointer-events-none">
          <div className="fade-up delay-3 glass-chip rounded-2xl p-4 w-[210px] pointer-events-auto">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted mb-2">
              <span>Potência</span>
              <span className="text-red font-medium tabular-nums">+25%</span>
            </div>
            <svg viewBox="0 0 180 46" className="w-full h-10 overflow-visible">
              <path
                d="M 4 40 Q 55 36 95 24 T 176 8"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.5"
              />
              <path
                d="M 4 42 Q 58 34 102 18 T 176 3"
                fill="none"
                stroke="#e1261c"
                strokeWidth="2"
                pathLength={100}
                className="svg-draw active"
              />
            </svg>
            <div className="font-mono text-[10px] text-ink-subtle mt-1 tabular-nums">
              570 cv → 668 cv (Stage 2)
            </div>
          </div>

          <div className="fade-up delay-4 glass-chip rounded-2xl p-4 w-[210px] pointer-events-auto">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted mb-2">
              <span>Torque</span>
              <span className="text-red font-medium tabular-nums">+30%</span>
            </div>
            <div className="flex items-end gap-1.5 h-10 mb-1">
              {[32, 46, 58, 72, 86, 94, 100, 88].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i >= 4 ? '#e1261c' : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>
            <div className="font-mono text-[10px] text-ink-subtle tabular-nums">
              Resposta imediata em baixa
            </div>
          </div>
        </div>

        {/* Bottom HUD strip (xl+ where wide viewport keeps it completely clear of centered OFERTA pill) */}
        <div className="fade-up delay-4 hidden xl:flex justify-between items-center font-mono text-[11px] text-ink/45 tracking-[0.14em] uppercase">
          <div>SYS / 458 • V8 CALIBRATION STUDIO</div>
          <a href="#manifesto" className="flex items-center gap-2.5 hover:text-ink transition-colors">
            <span>Scroll</span>
            <span className="scroll-arrow w-2.5 h-2.5 border-r border-b border-current mb-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
