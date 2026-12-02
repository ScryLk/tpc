'use client'

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { useContactModal } from '@/lib/contact-modal'
import { BUSINESS } from '@/lib/business'
import { stageState, subscribeScrollFrame } from '@/lib/stage-store'

const NAV_LINKS = [
  { code: '01', label: 'Estudo', href: '#estudo' },
  { code: '02', label: 'Ganhos', href: '#ganhos' },
  { code: '03', label: 'Configurador', href: '#configurador' },
  { code: '04', label: 'Processo', href: '#processo' },
  { code: '05', label: 'Resultados', href: '#resultados' },
]

function updateGlassLight(e: ReactMouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function Nav() {
  const { open } = useContactModal()
  const [compact, setCompact] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const compactRef = useRef(false)
  const ringPathRef = useRef<SVGRectElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const unsub = subscribeScrollFrame(() => {
      const isScrolled = stageState.scrollY > 120
      if (isScrolled !== compactRef.current) {
        compactRef.current = isScrolled
        setCompact(isScrolled)
      }

      if (ringPathRef.current) {
        const p = stageState.scrollProgress
        // pathLength="100" keeps dashoffset independent of pill width
        ringPathRef.current.style.strokeDashoffset = (100 - p * 100).toFixed(2)
      }
    })

    return unsub
  }, [])

  useEffect(() => {
    if (!dropdownOpen) return
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [dropdownOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[90] px-3.5 sm:px-5 lg:px-[30px] pointer-events-none"
        style={{ paddingTop: 'calc(0.85rem + env(safe-area-inset-top, 0px))' }}
      >
        <div className="relative h-[48px] lg:h-[54px] max-w-[1440px] mx-auto flex items-center justify-between gap-2 lg:block">
          {/* LEFT ISLAND: Navigation buttons in Liquid Glass (desktop) */}
          <div
            ref={dropdownRef}
            className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 pointer-events-auto"
          >
            <nav
              aria-label="Navegação principal"
              onMouseMove={updateGlassLight}
              className="lg-island h-[54px] px-1.5 rounded-full flex items-center gap-0.5 whitespace-nowrap"
            >
              {/* On 1024px-1279px: compact Seções dropdown + top quick links (Plaswill rhythm) */}
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className="xl:hidden lg-nav-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium cursor-pointer"
              >
                <span>Seções</span>
                <svg
                  width={13}
                  height={13}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <a
                href="#configurador"
                className="xl:hidden lg-nav-pill px-3.5 py-2 rounded-full text-[13px] font-medium"
              >
                Configurador
              </a>
              <a
                href="#resultados"
                className="xl:hidden lg-nav-pill px-3.5 py-2 rounded-full text-[13px] font-medium"
              >
                Resultados
              </a>

              {/* On xl (>=1280px): all 5 section buttons directly in Liquid Glass */}
              <div className="hidden xl:flex items-center gap-0.5">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="lg-nav-pill px-3.5 py-2 rounded-full text-[13px] font-medium tracking-[-0.005em]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>

            {/* Dropdown menu for lg (1024-1279px) */}
            {dropdownOpen && (
              <div className="lg-island absolute left-0 top-[calc(100%+12px)] w-64 rounded-2xl p-2 shadow-2xl">
                <div className="px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle">
                  Seções desta página
                </div>
                <div className="flex flex-col gap-0.5">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="lg-nav-pill flex items-center justify-between px-3 py-2 rounded-xl text-sm"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-red">{item.code}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* MOBILE LEFT: Circular Liquid Glass menu trigger */}
          <div className="lg:hidden shrink-0 pointer-events-auto">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="lg-icon w-[44px] h-[44px] rounded-full grid place-items-center cursor-pointer"
            >
              {mobileOpen ? (
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
                  <path d="M4 9h16M4 15h16" />
                </svg>
              )}
            </button>
          </div>

          {/* CENTER ISLAND: Centered TPC Logo inside morphing Liquid Glass pill + SVG scroll ring */}
          <div className="shrink-0 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 pointer-events-auto">
            <Link
              href="#hero"
              aria-label="TPC Performance, voltar ao topo"
              onMouseMove={updateGlassLight}
              className={`lg-island relative h-[46px] lg:h-[54px] rounded-full flex items-center justify-center ${
                compact
                  ? 'w-[104px] sm:w-[126px] lg:w-[144px]'
                  : 'w-[108px] sm:w-[136px] lg:w-[220px] xl:w-[250px]'
              }`}
            >
              {/* Perimeter scroll progress ring (Plaswill signature detail in TPC Red) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 144 54"
                preserveAspectRatio="none"
                className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300 ${
                  compact ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <rect
                  x="1"
                  y="1"
                  width="142"
                  height="52"
                  rx="26"
                  ry="26"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  ref={ringPathRef}
                  x="1"
                  y="1"
                  width="142"
                  height="52"
                  rx="26"
                  ry="26"
                  fill="none"
                  stroke="var(--acc)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset="100"
                  strokeLinecap="round"
                />
              </svg>

              <Logo size={32} priority className="lg:hidden" />
              <Logo size={36} priority className="hidden lg:block" />
            </Link>
          </div>

          {/* RIGHT ISLAND: Compact circular calendar icon on mobile (perfect symmetry with 44px left menu), full island on desktop */}
          <div className="shrink-0 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 pointer-events-auto">
            {/* Mobile & tablet: 44x44 crimson Liquid Glass calendar icon button */}
            <button
              type="button"
              onClick={open}
              aria-label="Agendar"
              title="Agendar"
              className="lg:hidden lg-btn-primary w-[44px] h-[44px] rounded-full grid place-items-center cursor-pointer"
            >
              <svg
                width={18}
                height={18}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="3" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </button>

            {/* Desktop (lg+): WhatsApp link + Agendar Liquid Glass pill */}
            <div
              onMouseMove={updateGlassLight}
              className="hidden lg:flex lg-island h-[54px] p-1.5 rounded-full items-center gap-1"
            >
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:inline-flex lg-nav-pill px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap"
              >
                WhatsApp
              </a>

              <button
                type="button"
                onClick={open}
                className="lg-btn-primary inline-flex items-center gap-2 h-[40px] px-5 rounded-full font-sans text-[13px] font-medium whitespace-nowrap cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/90" />
                <span>Agendar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Liquid Glass Navigation Overlay (sits above CtaBar and ChatWidget FAB) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[80] lg:hidden h-[100dvh] bg-bg/90 backdrop-blur-lg pt-24 px-5 flex flex-col justify-between overflow-y-auto overscroll-contain"
          style={{ paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false)
          }}
        >
          <div className="lg-island rounded-3xl p-4">
            <div className="px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle">
              Navegação
            </div>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="lg-nav-pill flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-red">{item.code}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                open()
              }}
              className="lg-btn-primary w-full py-3.5 px-6 rounded-full text-sm font-medium cursor-pointer"
            >
              <span>Agendar calibração</span>
            </button>
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lg-btn w-full py-3.5 px-6 rounded-full text-sm font-medium text-center"
            >
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  )
}
