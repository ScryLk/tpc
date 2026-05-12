'use client'

import { useEffect, useState, useTransition } from 'react'
import type { Contact, ContactStatus } from '@/lib/contacts-store'
import { buildResponseEmail } from '@/lib/email-template'
import { acceptContact, rejectContact } from './actions'

type RejectionTemplate = {
  reason: string
  customerMessage: (c: Contact) => string
  silentOnly?: boolean
}

const REJECTION_TEMPLATES: RejectionTemplate[] = [
  {
    reason: 'Solicitação incompleta',
    customerMessage: (c) =>
      `Olá ${firstName(c.name)}! Obrigado pelo contato${vehicleClause(c)}. Pra dar continuidade, preciso de algumas informações adicionais: foto/modelo da ECU, modificações já feitas e objetivo final do trabalho. Assim que tiveres isso, é só responder por aqui que retomo o atendimento.\n\nAbraço,\nThomas PowerChip`,
  },
  {
    reason: 'Solicitação inválida',
    customerMessage: (c) =>
      `Olá ${firstName(c.name)}, obrigado pela mensagem. Avaliei sua solicitação mas alguns dados não conferem. Se foi engano, é só refazer o contato com as informações corretas que retomo a análise.\n\nAbraço,\nThomas PowerChip`,
  },
  {
    reason: 'Dados inconsistentes',
    customerMessage: (c) =>
      `Olá ${firstName(c.name)}, obrigado pelo contato${vehicleClause(c)}. Identifiquei algumas inconsistências nas informações (provavelmente um erro de digitação). Você pode confirmar os dados do veículo e o que precisa? Assim retomo o atendimento.\n\nAbraço,\nThomas PowerChip`,
  },
  {
    reason: 'Fora do escopo do serviço',
    customerMessage: (c) =>
      `Olá ${firstName(c.name)}, obrigado pelo contato. Infelizmente o serviço que você precisa está fora do nosso escopo — aqui trabalho com reprogramação de injeção eletrônica (ECU/remap). Se precisar de uma indicação, é só me dizer que tento ajudar.\n\nAbraço,\nThomas PowerChip`,
  },
  {
    reason: 'Suspeita de spam',
    customerMessage: () => '',
    silentOnly: true,
  },
]

type ResponseTemplate = {
  name: string
  build: (c: Contact) => string
}

const RESPONSE_TEMPLATES: ResponseTemplate[] = [
  {
    name: 'Confirmação inicial',
    build: (c) =>
      `Olá ${firstName(c.name)}! Recebi sua solicitação${vehicleClause(c)} e já estou analisando. Em breve retorno com mais detalhes e te passo os próximos passos. Qualquer coisa, é só falar por aqui mesmo.\n\nAbraço,\nThomas PowerChip`,
  },
  {
    name: 'Pedir mais informações',
    build: (c) =>
      `Olá ${firstName(c.name)}! Obrigado pelo contato${vehicleClause(c)}. Pra te dar uma resposta precisa, preciso de algumas informações:\n\n• Foto/modelo da ECU atual\n• Modificações já feitas (escape, intake, intercooler, etc.)\n• Objetivo final (rua, pista, viagem, off-road)\n\nFico no aguardo!\n\nAbraço,\nThomas PowerChip`,
  },
  {
    name: 'Agendar visita',
    build: (c) =>
      `Olá ${firstName(c.name)}! Tudo certo${vehicleClause(c)}. Consigo te atender aqui na oficina nos próximos dias — qual dia e horário ficam bons pra você?\n\nEndereço: R. Hermann Meyer, 34 - Centro, Panambi - RS.\n\nAbraço,\nThomas PowerChip`,
  },
  {
    name: 'Orçamento prévio',
    build: (c) =>
      `Olá ${firstName(c.name)}! Com base nas informações${vehicleClause(c)}, o serviço fica em:\n\n• Valor: R$ [INSERIR]\n• Prazo: [INSERIR] horas\n• Garantia: 12 meses\n\nFaz sentido pra você? Posso já reservar uma data se quiser.\n\nAbraço,\nThomas PowerChip`,
  },
]

function firstName(full: string): string {
  return full.trim().split(/\s+/)[0]
}

function vehicleClause(c: Contact): string {
  if (!c.vehicle) return ''
  return ` sobre o ${c.vehicle}${c.year ? ` ${c.year}` : ''}`
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10 || digits.length === 11) return '55' + digits
  return digits
}

type ActionState =
  | { kind: 'closed' }
  | { kind: 'details'; contact: Contact }
  | { kind: 'reject'; contact: Contact }
  | { kind: 'accept'; contact: Contact }

export function ContactsList({ contacts }: { contacts: Contact[] }) {
  const [state, setState] = useState<ActionState>({ kind: 'closed' })
  const [filter, setFilter] = useState<'all' | ContactStatus>('all')
  const [isPending, startTransition] = useTransition()

  const filtered =
    filter === 'all' ? contacts : contacts.filter((c) => c.status === filter)

  const counts = {
    all: contacts.length,
    pending: contacts.filter((c) => c.status === 'pending').length,
    accepted: contacts.filter((c) => c.status === 'accepted').length,
    rejected: contacts.filter((c) => c.status === 'rejected').length,
  }

  const accept = (id: string, responseMessage: string) => {
    startTransition(() => acceptContact(id, responseMessage))
    setState({ kind: 'closed' })
  }
  const reject = (id: string, reason: string, message?: string) => {
    startTransition(() => rejectContact(id, reason, message))
    setState({ kind: 'closed' })
  }

  return (
    <>
      <div className="flex gap-2 mb-5 font-mono text-[11px] uppercase tracking-wider">
        <FilterChip
          active={filter === 'all'}
          onClick={() => setFilter('all')}
          label="Todas"
          count={counts.all}
        />
        <FilterChip
          active={filter === 'pending'}
          onClick={() => setFilter('pending')}
          label="Pendentes"
          count={counts.pending}
        />
        <FilterChip
          active={filter === 'accepted'}
          onClick={() => setFilter('accepted')}
          label="Aceitas"
          count={counts.accepted}
        />
        <FilterChip
          active={filter === 'rejected'}
          onClick={() => setFilter('rejected')}
          label="Recusadas"
          count={counts.rejected}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-bg-surface border border-line rounded-2xl p-12 text-center text-ink-muted">
          Nenhuma solicitação{filter !== 'all' ? ` ${filterLabel(filter)}` : ''} no momento.
        </div>
      ) : (
        <div className="bg-bg-surface border border-line rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-bg-elevated border-b border-line text-left font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  <th className="px-4 py-3 font-medium">Data</th>
                  <th className="px-4 py-3 font-medium">Nome</th>
                  <th className="px-4 py-3 font-medium">E-mail</th>
                  <th className="px-4 py-3 font-medium">Veículo</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <Row
                    key={c.id}
                    contact={c}
                    pending={isPending}
                    onView={() => setState({ kind: 'details', contact: c })}
                    onAccept={() => setState({ kind: 'accept', contact: c })}
                    onReject={() => setState({ kind: 'reject', contact: c })}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {state.kind === 'details' && (
        <DetailsModal
          contact={state.contact}
          onClose={() => setState({ kind: 'closed' })}
        />
      )}
      {state.kind === 'reject' && (
        <RejectModal
          contact={state.contact}
          onClose={() => setState({ kind: 'closed' })}
          onConfirm={(reason, message) => reject(state.contact.id, reason, message)}
          pending={isPending}
        />
      )}
      {state.kind === 'accept' && (
        <AcceptModal
          contact={state.contact}
          onClose={() => setState({ kind: 'closed' })}
          onConfirm={(message) => accept(state.contact.id, message)}
          pending={isPending}
        />
      )}
    </>
  )
}

function AcceptModal({
  contact: c,
  onClose,
  onConfirm,
  pending,
}: {
  contact: Contact
  onClose: () => void
  onConfirm: (message: string) => void
  pending: boolean
}) {
  const [templateIdx, setTemplateIdx] = useState(0)
  const [useCustom, setUseCustom] = useState(false)
  const [message, setMessage] = useState(() => RESPONSE_TEMPLATES[0].build(c))
  useEscapeKey(onClose)

  const selectTemplate = (idx: number) => {
    setTemplateIdx(idx)
    setUseCustom(false)
    setMessage(RESPONSE_TEMPLATES[idx].build(c))
  }

  const enableCustom = () => {
    setUseCustom(true)
    setMessage('')
  }

  const canSubmit = message.trim().length > 0

  const handleSend = () => {
    if (!canSubmit) return
    const text = message.trim()

    if (c.phone) {
      const wa = `https://wa.me/${normalizePhone(c.phone)}?text=${encodeURIComponent(text)}`
      window.open(wa, '_blank', 'noopener,noreferrer')
    }

    const subject = `Resposta da sua solicitação — Thomas PowerChip`
    const mailto = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    const a = document.createElement('a')
    a.href = mailto
    a.click()

    onConfirm(text)
  }

  const handlePreview = () => {
    const html = buildResponseEmail({
      recipientName: c.name,
      message: message.trim() || '(escreve a mensagem...)',
      logoUrl: `${window.location.origin}/_LOGO_TCP.png`,
    })
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank', 'width=720,height=860')
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }

  return (
    <ModalShell onClose={onClose}>
      <h3 className="font-sans font-medium text-xl tracking-tight mb-1.5 pr-12">
        Responder e aceitar
      </h3>
      <p className="text-ink-muted text-sm mb-5">
        {c.phone ? (
          <>
            A resposta vai abrir simultaneamente no <span className="text-ink font-medium">WhatsApp</span>{' '}
            (<span className="font-mono text-ink">{c.phone}</span>) e no seu cliente de e-mail
            (<span className="font-mono text-ink">{c.email}</span>).
          </>
        ) : (
          <>
            Só vai abrir no seu <span className="text-ink font-medium">cliente de e-mail</span>{' '}
            (<span className="font-mono text-ink">{c.email}</span>) — o cliente não informou telefone.
          </>
        )}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
        {RESPONSE_TEMPLATES.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => selectTemplate(i)}
            className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors text-left ${
              !useCustom && templateIdx === i
                ? 'border-red bg-red-soft text-ink'
                : 'border-line bg-bg-elevated text-ink-muted hover:border-ink-muted hover:text-ink'
            }`}
          >
            {t.name}
          </button>
        ))}
        <button
          type="button"
          onClick={enableCustom}
          className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors text-left ${
            useCustom
              ? 'border-red bg-red-soft text-ink'
              : 'border-line bg-bg-elevated text-ink-muted hover:border-ink-muted hover:text-ink'
          }`}
        >
          Outro (livre)
        </button>
      </div>

      <label className="block">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
          Mensagem
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={9}
          placeholder="Escreve a resposta..."
          className="mt-1.5 w-full bg-bg-input border border-line rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-red transition-colors resize-y leading-relaxed"
        />
      </label>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-ink-subtle font-mono uppercase tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        {c.phone ? 'WhatsApp + e-mail' : 'Só e-mail (telefone vazio)'}
      </div>

      <div className="flex flex-wrap justify-between gap-2.5 mt-6">
        <button
          type="button"
          onClick={handlePreview}
          disabled={!canSubmit || pending}
          className="px-4 py-2 rounded-full bg-bg-elevated border border-line text-ink text-sm hover:border-red hover:text-red transition-colors disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
        >
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Visualizar e-mail
        </button>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="px-4 py-2 rounded-full bg-bg-elevated border border-line text-ink text-sm hover:border-ink transition-colors disabled:opacity-60"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSend}
            disabled={!canSubmit || pending}
            className="px-4 py-2 rounded-full bg-red text-ink text-sm font-medium hover:bg-red-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {pending ? 'Salvando...' : 'Enviar e aceitar'}
          </button>
        </div>
      </div>
    </ModalShell>
  )
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean
  onClick: () => void
  label: string
  count: number
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full border transition-colors ${
        active
          ? 'bg-red border-red text-ink'
          : 'bg-bg-surface border-line text-ink-muted hover:border-red hover:text-ink'
      }`}
    >
      {label} <span className="opacity-60">({count})</span>
    </button>
  )
}

function filterLabel(f: ContactStatus): string {
  return { pending: 'pendente', accepted: 'aceita', rejected: 'recusada' }[f]
}

function Row({
  contact: c,
  pending,
  onView,
  onAccept,
  onReject,
}: {
  contact: Contact
  pending: boolean
  onView: () => void
  onAccept: () => void
  onReject: () => void
}) {
  const isPending = c.status === 'pending'
  return (
    <tr className={`border-b border-line last:border-0 hover:bg-bg-elevated/40 align-middle ${c.status === 'rejected' ? 'opacity-60' : ''}`}>
      <td className="px-4 py-3 text-ink-muted whitespace-nowrap font-mono text-[12px]">
        {formatDate(c.createdAt)}
      </td>
      <td className="px-4 py-3 font-medium">{c.name}</td>
      <td className="px-4 py-3 text-ink-muted break-all">
        <a href={`mailto:${c.email}`} className="hover:text-red transition-colors">
          {c.email}
        </a>
      </td>
      <td className="px-4 py-3 text-ink-muted whitespace-nowrap">
        {c.vehicle ? (
          <>
            {c.vehicle}
            {c.year ? <span className="text-ink-subtle"> ({c.year})</span> : null}
          </>
        ) : (
          <span className="text-ink-subtle">—</span>
        )}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={c.status} />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1.5">
          <IconButton
            label="Ver detalhes"
            onClick={onView}
            disabled={pending}
            variant="neutral"
          >
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </IconButton>
          {isPending && (
            <>
              <IconButton
                label="Aceitar"
                onClick={onAccept}
                disabled={pending}
                variant="accept"
              >
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </IconButton>
              <IconButton
                label="Recusar"
                onClick={onReject}
                disabled={pending}
                variant="reject"
              >
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </IconButton>
            </>
          )}
        </div>
      </td>
    </tr>
  )
}

function IconButton({
  label,
  onClick,
  disabled,
  variant,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  variant: 'neutral' | 'accept' | 'reject'
  children: React.ReactNode
}) {
  const variants = {
    neutral: 'border-line text-ink-muted hover:border-ink hover:text-ink',
    accept: 'border-line text-ink-muted hover:border-emerald-500 hover:text-emerald-500',
    reject: 'border-line text-ink-muted hover:border-red hover:text-red',
  }
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`w-8 h-8 rounded-full border bg-bg-surface grid place-items-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant]}`}
    >
      {children}
    </button>
  )
}

function StatusBadge({ status }: { status: ContactStatus }) {
  if (status === 'accepted') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-mono text-[10px] uppercase tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Aceita
      </span>
    )
  }
  if (status === 'rejected') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-soft border border-red/40 text-red font-mono text-[10px] uppercase tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-red" />
        Recusada
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-bg-elevated border border-line text-ink-muted font-mono text-[10px] uppercase tracking-wider">
      <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" />
      Pendente
    </span>
  )
}

function DetailsModal({
  contact: c,
  onClose,
}: {
  contact: Contact
  onClose: () => void
}) {
  useEscapeKey(onClose)
  return (
    <ModalShell onClose={onClose}>
      <div className="flex items-center gap-3 mb-5 pr-12">
        <h3 className="font-sans font-medium text-xl tracking-tight">Detalhes da solicitação</h3>
        <StatusBadge status={c.status} />
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
        <Detail label="Nome" value={c.name} />
        <Detail label="Recebida em" value={formatDateFull(c.createdAt)} />
        <Detail
          label="E-mail"
          value={
            <a href={`mailto:${c.email}`} className="hover:text-red break-all">
              {c.email}
            </a>
          }
        />
        <Detail
          label="Telefone"
          value={
            c.phone ? (
              <a href={`tel:${c.phone}`} className="hover:text-red">
                {c.phone}
              </a>
            ) : (
              <Empty />
            )
          }
        />
        <Detail label="Veículo" value={c.vehicle || <Empty />} />
        <Detail label="Ano" value={c.year || <Empty />} />
      </dl>

      <div className="mt-5">
        <DetailLabel>Mensagem</DetailLabel>
        <div className="text-sm text-ink leading-relaxed bg-bg-elevated border border-line rounded-xl px-4 py-3 mt-1.5 whitespace-pre-wrap min-h-[60px]">
          {c.message || <span className="text-ink-subtle">Sem mensagem adicional.</span>}
        </div>
      </div>

      {c.status === 'rejected' && c.rejectionReason && (
        <div className="mt-5">
          <DetailLabel>Motivo da recusa (interno)</DetailLabel>
          <div className="text-sm text-red bg-red-soft border border-red/30 rounded-xl px-4 py-3 mt-1.5">
            {c.rejectionReason}
          </div>
        </div>
      )}

      {c.status === 'rejected' && c.rejectionMessage && (
        <div className="mt-5">
          <DetailLabel>Mensagem enviada ao cliente</DetailLabel>
          <div className="text-sm text-ink bg-red-soft border border-red/30 rounded-xl px-4 py-3 mt-1.5 whitespace-pre-wrap leading-relaxed">
            {c.rejectionMessage}
          </div>
        </div>
      )}

      {c.status === 'rejected' && !c.rejectionMessage && c.rejectionReason && (
        <p className="mt-3 text-[11px] text-ink-subtle font-mono uppercase tracking-wider">
          Recusada em silêncio (cliente não foi notificado)
        </p>
      )}

      {c.status === 'accepted' && c.responseMessage && (
        <div className="mt-5">
          <DetailLabel>Resposta enviada</DetailLabel>
          <div className="text-sm text-ink bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 mt-1.5 whitespace-pre-wrap leading-relaxed">
            {c.responseMessage}
          </div>
        </div>
      )}

      {c.reviewedAt && (
        <p className="mt-5 text-[11px] text-ink-subtle font-mono uppercase tracking-wider">
          Última revisão: {formatDateFull(c.reviewedAt)}
        </p>
      )}

      <div className="mt-7 flex justify-end gap-2.5">
        <a
          href={`mailto:${c.email}`}
          className="px-4 py-2 rounded-full bg-red text-ink text-sm font-medium hover:bg-red-dark transition-colors"
        >
          Responder por e-mail
        </a>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-full bg-bg-elevated border border-line text-ink text-sm hover:border-ink transition-colors"
        >
          Fechar
        </button>
      </div>
    </ModalShell>
  )
}

function RejectModal({
  contact: c,
  onClose,
  onConfirm,
  pending,
}: {
  contact: Contact
  onClose: () => void
  onConfirm: (reason: string, message?: string) => void
  pending: boolean
}) {
  const [reasonIdx, setReasonIdx] = useState(0)
  const [useCustomReason, setUseCustomReason] = useState(false)
  const [customReason, setCustomReason] = useState('')
  const [message, setMessage] = useState(() =>
    REJECTION_TEMPLATES[0].customerMessage(c)
  )
  useEscapeKey(onClose)

  const currentTemplate = useCustomReason ? null : REJECTION_TEMPLATES[reasonIdx]
  const silentOnly = currentTemplate?.silentOnly ?? false
  const finalReason = useCustomReason ? customReason.trim() : currentTemplate!.reason
  const canSubmit = finalReason.length > 0

  const selectTemplate = (idx: number) => {
    setReasonIdx(idx)
    setUseCustomReason(false)
    const tpl = REJECTION_TEMPLATES[idx]
    setMessage(tpl.silentOnly ? '' : tpl.customerMessage(c))
  }

  const enableCustomReason = () => {
    setUseCustomReason(true)
    setMessage('')
  }

  const handleSendAndReject = () => {
    if (!canSubmit) return
    const text = message.trim()
    if (!text) return

    if (c.phone) {
      const wa = `https://wa.me/${normalizePhone(c.phone)}?text=${encodeURIComponent(text)}`
      window.open(wa, '_blank', 'noopener,noreferrer')
    }
    const subject = `Sobre sua solicitação — Thomas PowerChip`
    const mailto = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    const a = document.createElement('a')
    a.href = mailto
    a.click()

    onConfirm(finalReason, text)
  }

  const handleSilentReject = () => {
    if (!canSubmit) return
    onConfirm(finalReason, undefined)
  }

  const handlePreview = () => {
    if (!message.trim()) return
    const html = buildResponseEmail({
      recipientName: c.name,
      message: message.trim(),
      subject: 'Sobre sua solicitação — Thomas PowerChip',
      logoUrl: `${window.location.origin}/_LOGO_TCP.png`,
    })
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank', 'width=720,height=860')
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }

  return (
    <ModalShell onClose={onClose}>
      <h3 className="font-sans font-medium text-xl tracking-tight mb-1.5 pr-12">
        Recusar solicitação
      </h3>
      <p className="text-ink-muted text-sm mb-5">
        Recusando solicitação de <span className="text-ink font-medium">{c.name}</span>. Você pode notificar o cliente ou recusar em silêncio.
      </p>

      <DetailLabel>Motivo interno</DetailLabel>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1.5 mb-5">
        {REJECTION_TEMPLATES.map((t, i) => (
          <button
            key={t.reason}
            type="button"
            onClick={() => selectTemplate(i)}
            className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors text-left ${
              !useCustomReason && reasonIdx === i
                ? 'border-red bg-red-soft text-ink'
                : 'border-line bg-bg-elevated text-ink-muted hover:border-ink-muted hover:text-ink'
            }`}
          >
            {t.reason}
          </button>
        ))}
        <button
          type="button"
          onClick={enableCustomReason}
          className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors text-left ${
            useCustomReason
              ? 'border-red bg-red-soft text-ink'
              : 'border-line bg-bg-elevated text-ink-muted hover:border-ink-muted hover:text-ink'
          }`}
        >
          Outro (livre)
        </button>
      </div>

      {useCustomReason && (
        <input
          value={customReason}
          onChange={(e) => setCustomReason(e.target.value)}
          placeholder="Descreve o motivo interno..."
          className="w-full bg-bg-input border border-line rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-red transition-colors mb-5"
        />
      )}

      {silentOnly ? (
        <div className="bg-bg-elevated border border-line rounded-xl px-4 py-4 mb-5 text-sm text-ink-muted leading-relaxed">
          <strong className="text-ink block mb-1">Recusa silenciosa</strong>
          Pra esse motivo, não envia mensagem ao cliente. Só marca a solicitação como recusada.
        </div>
      ) : (
        <label className="block mb-5">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
            Mensagem ao cliente
          </span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={8}
            placeholder="Escreve a mensagem que vai pro cliente..."
            className="mt-1.5 w-full bg-bg-input border border-line rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-red transition-colors resize-y leading-relaxed"
          />
          <p className="mt-2 text-[11px] text-ink-subtle">
            {c.phone ? (
              <>Vai abrir no WhatsApp (<span className="font-mono">{c.phone}</span>) e no e-mail (<span className="font-mono">{c.email}</span>).</>
            ) : (
              <>Vai abrir só no e-mail (<span className="font-mono">{c.email}</span>) — sem telefone informado.</>
            )}
          </p>
        </label>
      )}

      <div className="flex flex-wrap justify-between gap-2.5 mt-6">
        {!silentOnly && (
          <button
            type="button"
            onClick={handlePreview}
            disabled={!message.trim() || pending}
            className="px-4 py-2 rounded-full bg-bg-elevated border border-line text-ink text-sm hover:border-red hover:text-red transition-colors disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
          >
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Visualizar e-mail
          </button>
        )}
        <div className={`flex gap-2.5 ${silentOnly ? 'ml-auto' : ''}`}>
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="px-4 py-2 rounded-full bg-bg-elevated border border-line text-ink text-sm hover:border-ink transition-colors disabled:opacity-60"
          >
            Cancelar
          </button>
          {!silentOnly && (
            <button
              type="button"
              onClick={handleSilentReject}
              disabled={!canSubmit || pending}
              className="px-4 py-2 rounded-full bg-bg-elevated border border-line text-ink-muted text-sm hover:border-red hover:text-red transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Recusar sem notificar
            </button>
          )}
          <button
            type="button"
            onClick={silentOnly ? handleSilentReject : handleSendAndReject}
            disabled={!canSubmit || pending || (!silentOnly && !message.trim())}
            className="px-4 py-2 rounded-full bg-red text-ink text-sm font-medium hover:bg-red-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {pending
              ? 'Recusando...'
              : silentOnly
                ? 'Recusar (silencioso)'
                : 'Enviar e recusar'}
          </button>
        </div>
      </div>
    </ModalShell>
  )
}

function ModalShell({
  onClose,
  children,
}: {
  onClose: () => void
  children: React.ReactNode
}) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-black/70"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative w-full max-w-[600px] max-h-[92vh] overflow-y-auto bg-bg-surface border border-line rounded-3xl p-7 md:p-8">
        <button
          onClick={onClose}
          aria-label="Fechar"
          type="button"
          className="absolute top-4 right-4 w-9 h-9 rounded-full grid place-items-center bg-bg-elevated border border-line hover:bg-red hover:border-red transition-colors text-ink"
        >
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  )
}

function Detail({
  label,
  value,
}: {
  label: string
  value: React.ReactNode
}) {
  return (
    <div>
      <DetailLabel>{label}</DetailLabel>
      <div className="mt-1 text-ink">{value}</div>
    </div>
  )
}

function DetailLabel({ children }: { children: React.ReactNode }) {
  return (
    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
      {children}
    </dt>
  )
}

function Empty() {
  return <span className="text-ink-subtle">—</span>
}

function useEscapeKey(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatDateFull(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
