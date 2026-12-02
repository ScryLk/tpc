'use client'

import { useState } from 'react'
import { useContactModal } from '@/lib/contact-modal'

export function CtaBar() {
  const [closed, setClosed] = useState(false)
  const { open } = useContactModal()
  if (closed) return null

  return (
    <div
      className="fixed inset-x-3 sm:inset-x-4 z-[60] flex justify-center pointer-events-none"
      style={{ bottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="cta-bar-in lg-bar pointer-events-auto w-full md:w-auto md:max-w-[760px] rounded-2xl md:rounded-full px-3.5 sm:px-4 md:px-5 py-2.5 flex items-center justify-between gap-2.5 md:gap-4 text-[12px] sm:text-[12.5px] md:text-[13px] font-medium">
        <div className="flex-1 text-left md:text-center leading-snug">
          <span className="hidden md:inline-block bg-white/20 border border-white/30 px-2.5 py-0.5 rounded-full font-mono text-xs mr-2">
            OFERTA
          </span>
          <span className="hidden sm:inline">Primeiros 20 agendamentos do mês recebem 12 meses de garantia estendida em Stage 1.</span>
          <span className="sm:hidden">12 meses de garantia estendida nos próximos 20 agendamentos.</span>
        </div>

        <button
          type="button"
          onClick={open}
          className="lg-btn shrink-0 min-h-[38px] px-3.5 md:px-4 py-1.5 rounded-full text-[12px] md:text-[13px] font-medium cursor-pointer whitespace-nowrap"
        >
          <span>Quero agendar</span>
        </button>

        <button
          onClick={() => setClosed(true)}
          aria-label="Fechar"
          className="lg-icon shrink-0 w-9 h-9 md:w-8 md:h-8 rounded-full grid place-items-center cursor-pointer !bg-white/15 !border-white/30 !text-white hover:!bg-white/30 hover:!border-white/60 hover:!shadow-none"
        >
          <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
