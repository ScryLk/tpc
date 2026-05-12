'use client'

import { useReveal } from '@/lib/hooks/useReveal'

export function Testimonial() {
  const quote = useReveal<HTMLDivElement>()
  const author = useReveal<HTMLDivElement>()
  const stats = useReveal<HTMLDivElement>()

  return (
    <section className="py-4 md:py-6">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <p
          ref={quote.ref as React.RefObject<HTMLParagraphElement>}
          className={`reveal ${quote.inView ? 'in-view' : ''} font-sans font-normal text-[clamp(28px,3.4vw,48px)] leading-[1.15] tracking-[-0.025em] max-w-[980px] mx-auto mb-3.5 text-center`}
        >
          &ldquo;O Huracán saiu daqui outro carro.{' '}
          <em className="not-italic text-red italic">Mais 60cv reais</em> sem hardware extra, resposta absurda na saída de curva, e som de pop no escape que valeu o investimento sozinho. Sem light no painel, garantia intacta.&rdquo;
        </p>

        <div
          ref={author.ref}
          className={`reveal ${author.inView ? 'in-view' : ''} delay-1 flex items-center justify-center gap-3.5 mb-4`}
        >
          <div className="w-11 h-11 rounded-full bg-ink text-bg grid place-items-center text-[13px] font-medium">
            MA
          </div>
          <div>
            <div className="text-sm font-medium">Marcelo Andrade</div>
            <div className="font-mono text-[11px] text-ink-subtle tracking-wider">
              LAMBORGHINI HURACÁN EVO • STAGE 1
            </div>
          </div>
        </div>

        <div
          ref={stats.ref}
          className={`reveal ${stats.inView ? 'in-view' : ''} delay-2 grid grid-cols-2 md:grid-cols-4 max-w-[900px] mx-auto border-t border-b border-line`}
        >
          <StatCell label="Potência stock" value="610 cv" />
          <StatCell label="Pós remap" value="670 cv" gain />
          <StatCell label="Torque stock" value="60 kgfm" />
          <StatCell label="Pós remap" value="68 kgfm" gain />
        </div>
      </div>
    </section>
  )
}

function StatCell({ label, value, gain = false }: { label: string; value: string; gain?: boolean }) {
  return (
    <div className="py-6 md:py-7 px-3 md:px-5 text-center border-line md:border-r last:md:border-r-0 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r border-b md:border-b-0 [&:nth-last-child(-n+2)]:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0">
      <div className="font-mono text-[10px] text-ink-subtle tracking-wider uppercase mb-3">
        {label}
      </div>
      <div className={`font-sans font-medium text-[26px] md:text-[32px] tracking-tight ${gain ? 'text-red' : ''}`}>
        {value}
      </div>
    </div>
  )
}
