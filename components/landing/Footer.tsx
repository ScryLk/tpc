import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { BUSINESS } from '@/lib/business'

const MAP_QUERY = encodeURIComponent(
  'Thomas PowerChip, R. Hermann Meyer, 34 - Centro, Panambi - RS'
)
const MAP_SRC = `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`

type SocialIcon = {
  label: string
  href: string
  external: boolean
  svg: React.ReactNode
}

const SOCIALS: SocialIcon[] = [
  {
    label: 'WhatsApp',
    href: BUSINESS.whatsappUrl,
    external: true,
    svg: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: BUSINESS.instagramUrl,
    external: true,
    svg: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: BUSINESS.facebookUrl,
    external: true,
    svg: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: BUSINESS.youtubeUrl,
    external: true,
    svg: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: BUSINESS.tiktokUrl,
    external: true,
    svg: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z" />
      </svg>
    ),
  },
]

export function Footer() {
  return (
    <footer id="contato" className="relative z-[10] bg-bg pt-14 md:pt-20 pb-28 md:pb-24 border-t border-line overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr] gap-10 md:gap-12 mb-10 md:mb-12">
          <div>
            <Link href="/" className="inline-block mb-5">
              <Logo size={48} />
            </Link>
            <p className="text-ink-muted text-sm max-w-xs leading-relaxed mb-6">
              Reprogramação de injeção eletrônica desde 2013. Mapas próprios, garantia integral, sem improviso.
            </p>
            <div className="flex flex-wrap gap-2.5 mb-5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.external ? '_blank' : undefined}
                  rel={s.external ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  title={s.label}
                  className="lg-icon w-11 h-11 rounded-full grid place-items-center"
                >
                  {s.svg}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <a
                href={BUSINESS.phoneTel}
                className="text-ink-muted hover:text-red transition-colors"
              >
                {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="text-ink-muted hover:text-red transition-colors break-all"
              >
                {BUSINESS.email}
              </a>
            </div>
          </div>

          <FooterCol
            title="Serviços"
            links={[
              ['Estudo da ECU', '#estudo'],
              ['Ganhos em dinamômetro', '#ganhos'],
              ['Configurador 3D', '#configurador'],
              ['Interface OBD-II', '#dispositivo'],
            ]}
          />

          <FooterCol
            title="Empresa"
            links={[
              ['Manifesto', '#manifesto'],
              ['Como funciona', '#processo'],
              ['Resultados reais', '#resultados'],
              ['Contato', '#contato-form'],
            ]}
          />

          <div>
            <h5 className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-subtle font-medium mb-4">
              Endereço
            </h5>
            <address className="not-italic text-ink text-sm leading-relaxed mb-3">
              {BUSINESS.address.street}<br />
              {BUSINESS.address.neighborhood}, {BUSINESS.address.city} – {BUSINESS.address.state}<br />
              <span className="text-ink-muted">CEP {BUSINESS.address.cep}</span>
            </address>
            <Link
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-red text-sm hover:underline"
            >
              Como chegar
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-line mb-10 h-[220px] md:h-[280px] bg-bg-elevated">
          <iframe
            src={MAP_SRC}
            className="w-full h-full"
            style={{ filter: 'invert(0.92) hue-rotate(180deg) saturate(0.5) brightness(0.92)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Thomas PowerChip"
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-3 pt-6 border-t border-line font-mono text-[11px] text-ink-subtle tracking-wider">
          <span>© 2026 {BUSINESS.legalName.toUpperCase()}</span>
          <span>MODELO 3D FERRARI 458 POR VICENT091036 (CC BY 4.0) · BUILT FOR PERFORMANCE</span>
        </div>

        {/* Full-bleed closing watermark */}
        <div
          aria-hidden="true"
          className="watermark-text select-none pointer-events-none font-sans font-medium text-center leading-[0.85] tracking-[-0.06em] text-[clamp(72px,17vw,240px)] mt-8 -mb-6"
        >
          TPC
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h5 className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-subtle font-medium mb-4">
        {title}
      </h5>
      <ul className="flex flex-col gap-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-ink text-sm hover:text-red transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
