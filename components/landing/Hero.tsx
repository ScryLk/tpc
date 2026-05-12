'use client'

import Link from 'next/link'
import { HeroCar } from './HeroCar'
import { BUSINESS } from '@/lib/business'

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center py-24 md:py-30 overflow-hidden">
      {/* Atmospheric lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 75% 60%, rgba(225,38,28,0.12), transparent 60%),
            radial-gradient(ellipse 80% 60% at 65% 80%, rgba(255,255,255,0.04), transparent 50%)
          `,
        }}
      />

      {/* Car silhouette behind text */}
      <div
        className="absolute inset-0 z-[1] flex items-center justify-center fade-up"
        style={{ opacity: 0.55, animationDelay: '0.6s' }}
      >
        <div className="w-[min(1200px,95%)]">
          <HeroCar />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-[3] max-w-[1440px] mx-auto px-5 md:px-10 w-full text-center">
        <div className="fade-up delay-1 inline-block font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-ink/50 mb-8 md:mb-12">
          Reprogramação de ECU certificada
        </div>

        <h1 className="font-sans font-medium text-display-xl mb-8 md:mb-10">
          <span className="title-line delay-1">
            <span>A potência não tava</span>
          </span>
          <span className="title-line delay-2">
            <span>
              perdida. Tava <em className="not-italic text-red italic font-normal">trancada</em>.
            </span>
          </span>
        </h1>

        <p className="fade-up delay-2 max-w-[480px] mx-auto mb-10 md:mb-14 text-[15px] md:text-[17px] text-ink/60 leading-relaxed">
          Mapas calibrados sob medida pra cada motor. Sem chip de gambiarra, sem perda de garantia mal explicada, sem promessa que o dinamômetro não comprova.
        </p>

        <div className="fade-up delay-3 flex flex-col sm:inline-flex sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 w-full max-w-[320px] sm:max-w-none mx-auto">
          <Link
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-red text-ink text-sm font-medium transition-all hover:bg-red-dark hover:-translate-y-px whitespace-nowrap"
          >
            Falar no WhatsApp
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>

          <Link
            href="#numeros"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-transparent text-ink text-sm font-medium border border-line-strong transition-all hover:border-ink hover:bg-white/[0.04] whitespace-nowrap"
          >
            Ver ganhos reais
          </Link>
        </div>
      </div>

      {/* Bottom HUD strip */}
      <div className="fade-up delay-4 hidden md:flex absolute bottom-8 left-0 right-0 z-[4] justify-between items-center px-10 font-mono text-[11px] text-ink/40 tracking-[0.14em] uppercase">
        <div>SYS / 003 • V10 STAGE 1</div>
        <div className="flex items-center gap-2.5">
          <span>Scroll</span>
          <span className="scroll-arrow w-2.5 h-2.5 border-r border-b border-current mb-1" />
        </div>
      </div>
    </section>
  )
}
