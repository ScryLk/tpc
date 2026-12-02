'use client'

import { useReveal } from '@/lib/hooks/useReveal'

const STEPS = [
  {
    step: 'Passo 01',
    title: 'Diagnóstico full scan',
    desc: 'Leitura completa da árvore eletrônica. Identifica falhas pré-existentes e valida se o motor está apto à calibração.',
  },
  {
    step: 'Passo 02',
    title: 'Leitura da ECU',
    desc: 'Extração do arquivo original via OBD-II. Backup salvo localmente e enviado por e-mail antes de qualquer alteração.',
  },
  {
    step: 'Passo 03',
    title: 'Mapa novo',
    desc: 'Calibração desenvolvida em cima do seu arquivo, ajustada para combustível, hardware e uso real do veículo.',
  },
  {
    step: 'Passo 04',
    title: 'Gravação e teste',
    desc: 'Flash da nova programação, test drive de validação e demonstração. Se soar errado, volta ao original na hora.',
  },
]

export function Process() {
  const head = useReveal<HTMLDivElement>()

  return (
    <section id="processo" className="relative z-[10] scroll-mt-24 bg-bg pt-16 md:pt-24 pb-16 md:pb-24 border-t border-line">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div
          ref={head.ref}
          className={`reveal ${head.inView ? 'in-view' : ''} text-center mb-12 md:mb-20`}
        >
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted mb-5">
            Como funciona
          </div>
          <h2 className="font-sans font-normal text-display-lg">
            Quatro horas. <em className="editorial-accent text-red">Um carro novo.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-line">
          {STEPS.map((s, i) => (
            <ProcessCell key={s.step} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessCell({ step, title, desc, index }: { step: string; title: string; desc: string; index: number }) {
  const { ref, inView } = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'in-view' : ''} ${index > 0 ? 'delay-' + Math.min(index, 3) : ''} p-7 md:p-12 lg:border-r last:lg:border-r-0 md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r border-line border-b md:border-b lg:border-b-0 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+2)]:border-b-0`}
    >
      <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-red mb-6 md:mb-9">{step}</div>
      <h4 className="font-sans font-medium text-xl md:text-2xl tracking-[-0.015em] leading-[1.1] mb-3 md:mb-3.5">{title}</h4>
      <p className="text-sm text-ink-muted leading-relaxed">{desc}</p>
    </div>
  )
}
