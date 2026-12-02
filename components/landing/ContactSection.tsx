'use client'

import { useState, type FormEvent } from 'react'
import { BUSINESS } from '@/lib/business'
import { useReveal } from '@/lib/hooks/useReveal'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type FormState = {
  name: string
  email: string
  phone: string
  vehicle: string
  year: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  vehicle: '',
  year: '',
  message: '',
}

function validate(form: FormState): Errors {
  const errors: Errors = {}
  const name = form.name.trim()
  const email = form.email.trim()

  if (!name || name.length < 2 || !/\p{L}/u.test(name)) {
    errors.name = 'Informe um nome válido.'
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Informe um e-mail válido.'
  }
  return errors
}

export function ContactSection() {
  const leftReveal = useReveal<HTMLDivElement>()
  const formReveal = useReveal<HTMLDivElement>()

  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const update =
    <K extends keyof FormState>(field: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch (err) {
      console.error('[ContactSection] submit failed:', err)
      setStatus('error')
    }
  }

  const submitting = status === 'submitting'

  const inputBase =
    'w-full bg-bg-input/90 border rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none transition-colors'
  const inputCls = (field: keyof FormState) =>
    `${inputBase} ${errors[field] ? 'border-red focus:border-red' : 'border-line focus:border-red'}`

  return (
    <section
      id="contato-form"
      className="relative z-[10] scroll-mt-24 bg-bg border-t border-line py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-12 lg:gap-16 items-start">
        {/* Left: Editorial pitch + direct channels */}
        <div
          ref={leftReveal.ref}
          className={`reveal ${leftReveal.inView ? 'in-view' : ''}`}
        >
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-red mb-4">
            Agende sua calibração
          </div>
          <h2 className="font-sans font-normal text-display-md mb-5">
            Conte qual é o seu{' '}
            <em className="editorial-accent text-red">motor.</em>
          </h2>
          <p className="text-[15px] text-ink-muted leading-relaxed max-w-[440px] mb-8">
            Envie os dados do seu veículo e retornamos com a estimativa real de ganho em potência e torque, tempo de serviço e disponibilidade na oficina.
          </p>

          <div className="space-y-3 border-t border-line pt-6 mb-8 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle">
                WhatsApp
              </span>
              <a
                href={BUSINESS.phoneTel}
                className="text-ink hover:text-red transition-colors tabular-nums"
              >
                {BUSINESS.phone}
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle">
                E-mail
              </span>
              <a
                href={BUSINESS.emailHref}
                className="text-ink hover:text-red transition-colors break-all"
              >
                {BUSINESS.email}
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle">
                Oficina
              </span>
              <span className="text-ink-muted text-right">
                {BUSINESS.address.street}, {BUSINESS.address.city}/{BUSINESS.address.state}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lg-btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
            >
              <span>Falar no WhatsApp</span>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lg-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
            >
              <span>{BUSINESS.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Right: Contact form card */}
        <div
          ref={formReveal.ref}
          className={`reveal ${formReveal.inView ? 'in-view' : ''} delay-1 rounded-3xl bg-bg-surface border border-line p-6 md:p-9`}
        >
          {status === 'success' ? (
            <div className="py-8 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-red/15 border border-red grid place-items-center mb-5">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#e1261c"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="font-sans font-medium text-2xl tracking-tight mb-2">
                Solicitação enviada!
              </h3>
              <p className="text-sm text-ink-muted max-w-[380px] mb-7 leading-relaxed">
                Recebemos seus dados. Nossa equipe técnica analisa o mapa do seu veículo e retorna em breve.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="lg-btn px-6 py-3 rounded-full text-sm font-medium cursor-pointer"
              >
                <span>Enviar outra solicitação</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle mb-2"
                  >
                    Nome *
                  </label>
                  <input
                    id="contact-name"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Seu nome"
                    aria-invalid={!!errors.name}
                    disabled={submitting}
                    className={inputCls('name')}
                  />
                  {errors.name && (
                    <p role="alert" className="text-red text-xs mt-1.5">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle mb-2"
                  >
                    E-mail *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="voce@email.com"
                    aria-invalid={!!errors.email}
                    disabled={submitting}
                    className={inputCls('email')}
                  />
                  {errors.email && (
                    <p role="alert" className="text-red text-xs mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle mb-2"
                  >
                    WhatsApp / Telefone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="(55) 99999-9999"
                    disabled={submitting}
                    className={inputCls('phone')}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-vehicle"
                    className="block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle mb-2"
                  >
                    Veículo
                  </label>
                  <input
                    id="contact-vehicle"
                    value={form.vehicle}
                    onChange={update('vehicle')}
                    placeholder="Ex: Golf GTI, BMW M3"
                    disabled={submitting}
                    className={inputCls('vehicle')}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-year"
                    className="block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle mb-2"
                  >
                    Ano
                  </label>
                  <input
                    id="contact-year"
                    value={form.year}
                    onChange={update('year')}
                    placeholder="2023"
                    maxLength={4}
                    inputMode="numeric"
                    disabled={submitting}
                    className={inputCls('year')}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle mb-2"
                >
                  Objetivo ou observações
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Conta o que você busca: Stage 1/2, retomada na estrada, economia, downpipe, câmbio..."
                  disabled={submitting}
                  className={`${inputCls('message')} resize-none`}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="text-red text-xs">
                  Não foi possível enviar agora. Tente novamente em instantes ou chame direto no WhatsApp.
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="lg-btn-primary mt-1 w-full py-3.5 px-6 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{submitting ? 'Enviando...' : 'Enviar solicitação'}</span>
                {!submitting && (
                  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
