'use client'

import { useState } from 'react'
import { useContactModal } from '@/lib/contact-modal'

export function CtaBar() {
  const [closed, setClosed] = useState(false)
  const { open } = useContactModal()
  if (closed) return null

  return (
    <div className="cta-bar-in fixed bottom-4 left-4 right-4 z-[60] bg-red text-ink rounded-2xl md:rounded-full px-4 md:px-7 py-3 md:py-3.5 flex items-center justify-between gap-3 md:gap-6 text-[13px] md:text-sm font-medium shadow-[0_20px_40px_-10px_rgba(225,38,28,0.4)]">
      <div className="flex-1 text-left md:text-center leading-snug">
        <span className="hidden md:inline-block bg-white/20 px-2.5 py-0.5 rounded-full font-mono text-xs mr-2">
          OFERTA
        </span>
        <span className="hidden sm:inline">Primeiros 20 agendamentos do mês recebem 12 meses de garantia estendida em Stage 1.</span>
        <span className="sm:hidden">12 meses de garantia estendida nos próximos 20 agendamentos.</span>
      </div>

      <button
        type="button"
        onClick={open}
        className="shrink-0 bg-black/25 text-ink px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[12px] md:text-[13px] hover:bg-black/40 transition-colors cursor-pointer whitespace-nowrap"
      >
        Quero agendar
      </button>

      <button
        onClick={() => setClosed(true)}
        aria-label="Fechar"
        className="shrink-0 bg-white/15 w-7 h-7 rounded-full grid place-items-center hover:bg-black/30 transition-colors"
      >
        <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
