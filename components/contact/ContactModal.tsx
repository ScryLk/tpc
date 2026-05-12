'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { BUSINESS } from '@/lib/business'
import { useContactModal } from '@/lib/contact-modal'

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

const initialForm: FormState = {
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
    errors.name = 'Nome vazio ou inválido.'
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'E-mail vazio ou inválido.'
  }

  return errors
}

export function ContactModal() {
  const { isOpen, close } = useContactModal()
  const [mounted, setMounted] = useState(false)
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!isOpen) {
      setForm(initialForm)
      setErrors({})
      setStatus('idle')
      return
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  if (!mounted || !isOpen) return null

  const update =
    <K extends keyof FormState>(field: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const newErrors = validate(form)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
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
    } catch (err) {
      console.error('[ContactModal] submit failed:', err)
      setStatus('error')
    }
  }

  const inputBase =
    'w-full bg-bg-input border rounded-xl px-4 py-3 text-sm placeholder:text-ink-subtle text-ink focus:outline-none transition-colors'
  const inputCls = (field: keyof FormState) =>
    `${inputBase} ${errors[field] ? 'border-red focus:border-red' : 'border-line focus:border-red'}`

  const submitting = status === 'submitting'

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-black/70 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto bg-bg-surface border border-line rounded-3xl p-7 md:p-9">
        <button
          onClick={close}
          aria-label="Fechar"
          type="button"
          className="absolute top-4 right-4 w-9 h-9 rounded-full grid place-items-center bg-bg-elevated border border-line hover:bg-red hover:border-red transition-colors text-ink"
        >
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <SuccessPanel onClose={close} />
        ) : (
          <>
            <h3 className="font-sans font-medium text-2xl tracking-tight mb-6">
              Vamos conversar
            </h3>

            <div className="flex flex-col sm:flex-row gap-2.5 mb-2.5">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-full bg-red text-ink text-sm font-medium hover:bg-red-dark transition-colors"
              >
                <WhatsAppIcon />
                Falar agora
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-full bg-bg-elevated border border-line text-ink text-sm font-medium hover:border-red hover:text-red transition-all"
              >
                <InstagramIcon />
                {BUSINESS.instagramHandle}
              </a>
            </div>
            <p className="text-[11px] text-ink-subtle text-center mb-5">
              Atalhos pra falar direto com a gente
            </p>

            <div className="flex items-center gap-3 my-5 text-[10px] tracking-[0.14em] uppercase text-ink-subtle font-mono">
              <div className="flex-1 h-px bg-line" />
              <span>ou nos envia uma solicitação</span>
              <div className="flex-1 h-px bg-line" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
              <Field error={errors.name}>
                <input
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Nome *"
                  aria-invalid={!!errors.name}
                  disabled={submitting}
                  className={inputCls('name')}
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="E-mail *"
                    aria-invalid={!!errors.email}
                    disabled={submitting}
                    className={inputCls('email')}
                  />
                </Field>
                <Field error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="Telefone"
                    disabled={submitting}
                    className={inputCls('phone')}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-[2fr_1fr] gap-3">
                <input
                  value={form.vehicle}
                  onChange={update('vehicle')}
                  placeholder="Veículo (ex: Golf GTI)"
                  disabled={submitting}
                  className={inputCls('vehicle')}
                />
                <input
                  value={form.year}
                  onChange={update('year')}
                  placeholder="Ano"
                  maxLength={4}
                  inputMode="numeric"
                  disabled={submitting}
                  className={inputCls('year')}
                />
              </div>

              <textarea
                value={form.message}
                onChange={update('message')}
                placeholder="Conta um pouco do teu objetivo (rua, pista, viagem, off-road, problemas atuais...)"
                rows={3}
                disabled={submitting}
                className={inputCls('message') + ' resize-none'}
              />

              {status === 'error' && (
                <p role="alert" className="text-red text-xs flex items-center gap-1.5">
                  <ErrorIcon />
                  Não conseguimos enviar agora. Tenta de novo em alguns instantes ou usa o WhatsApp acima.
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 px-6 py-3.5 rounded-full bg-red text-ink text-sm font-medium hover:bg-red-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Spinner />
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar solicitação
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  )
}

function SuccessPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center text-center py-4">
      <div className="w-16 h-16 rounded-full bg-red/15 border border-red grid place-items-center mb-5">
        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#e1261c" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h3 className="font-sans font-medium text-2xl tracking-tight mb-2">Recebido!</h3>
      <p className="text-ink-muted text-sm max-w-[380px] mb-7">
        Obrigado por entrar em contato. Em breve nosso time retorna pra você. Se preferir falar agora, é só usar o WhatsApp abaixo.
      </p>
      <div className="flex flex-col sm:flex-row gap-2.5 w-full">
        <a
          href={BUSINESS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-full bg-red text-ink text-sm font-medium hover:bg-red-dark transition-colors"
        >
          <WhatsAppIcon />
          Falar no WhatsApp
        </a>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-3 rounded-full bg-bg-elevated border border-line text-ink text-sm font-medium hover:border-red hover:text-red transition-all"
        >
          Voltar ao site
        </button>
      </div>
    </div>
  )
}

function Field({ error, children }: { error?: string; children: React.ReactNode }) {
  return (
    <div>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 ml-1 text-red text-xs flex items-center gap-1.5">
          <ErrorIcon />
          {error}
        </p>
      )}
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

function ErrorIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

function Spinner() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
