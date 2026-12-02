const ITEMS = [
  'STAGE 1',
  '+30% TORQUE',
  'OBD-II DIRECT',
  'DINAMÔMETRO',
  '+25% POTÊNCIA',
  'MAPA SOB MEDIDA',
  '−15% CONSUMO',
  'BACKUP INTEGRAL',
]

export function Marquee() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div
      aria-hidden="true"
      className="relative z-[6] overflow-hidden border-y border-line bg-bg/95 py-6 md:py-8 select-none"
    >
      <div className="marquee-track flex items-center gap-10 md:gap-14">
        {repeated.map((label, i) => (
          <div key={`${label}-${i}`} className="flex items-center gap-10 md:gap-14 shrink-0">
            <span
              className={`font-sans font-medium text-[clamp(28px,4.5vw,60px)] tracking-[-0.03em] leading-none ${
                i % 2 === 1 ? 'text-outline' : 'text-ink'
              }`}
            >
              {label}
            </span>
            <span className="w-2 h-2 rounded-full bg-red shrink-0" />
          </div>
        ))}
      </div>
    </div>
  )
}
