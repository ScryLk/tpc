'use client'

import { useReveal } from '@/lib/hooks/useReveal'
import { useCounter } from '@/lib/hooks/useCounter'

type NumCellProps = {
  label: string
  target: number
  sign: '+' | '−'
  desc: string
}

function NumCell({ label, target, sign, desc }: NumCellProps) {
  const { ref, inView } = useReveal<HTMLDivElement>()
  const value = useCounter(target, 1800, inView)

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'in-view' : ''} p-7 md:p-15 border-line md:border-r last:md:border-r-0 border-b md:border-b-0 last:border-b-0`}
    >
      <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-subtle mb-5 md:mb-7">
        {label}
      </div>

      <div className="font-sans font-medium text-[clamp(64px,9vw,144px)] leading-[0.9] tracking-[-0.05em] flex items-baseline gap-1">
        <span className="text-[0.45em] text-red font-normal">{sign}</span>
        <span>{value}</span>
        <span className="text-[0.3em] text-ink-muted ml-1">%</span>
      </div>

      <p className="mt-5 md:mt-6 text-sm text-ink-muted leading-relaxed max-w-[280px]">{desc}</p>
    </div>
  )
}

export function Numbers() {
  const { ref, inView } = useReveal<HTMLDivElement>()

  return (
    <section id="numeros" className="pt-12 md:pt-16 pb-12 md:pb-16 border-t border-line">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div
          ref={ref}
          className={`reveal ${inView ? 'in-view' : ''} flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-15 mb-12 md:mb-25 flex-wrap`}
        >
          <h2 className="font-sans font-medium text-display-lg max-w-[720px]">
            Os números mudam. <em className="not-italic text-red italic font-normal">O motor sente.</em>
          </h2>
          <p className="max-w-[360px] text-[14px] md:text-[15px] text-ink-muted leading-relaxed">
            Médias aferidas em dinamômetro com mais de três mil veículos calibrados. Cada motor recebe mapa próprio, dentro da margem de segurança do fabricante.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-line">
          <NumCell label="Torque" target={30} sign="+" desc="Resposta na baixa rotação. Ultrapassagem deixa de ser drama, retomada deixa de ser espera." />
          <NumCell label="Potência" target={25} sign="+" desc="Curva linear até a redline. Sem buraco, sem patamar morto, sem chocada na alta." />
          <NumCell label="Consumo" target={15} sign="−" desc="Mapa otimizado pra eficiência. Você gasta menos e roda mais, com o pé mais leve." />
        </div>
      </div>
    </section>
  )
}
