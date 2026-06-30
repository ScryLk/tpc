// Forward de lead da landing pro TPC Painel (POST /leads).
//
// A landing continua salvando local em contacts.json (fonte de fallback). Isto
// aqui é a costura: manda o mesmo lead pra API do painel, que cria o registro,
// notifica o admin e centraliza a triagem. Best-effort por design: se o painel
// estiver fora ou recusar, o lead já está seguro no contacts.json, então a
// falha é logada mas não derruba a request do visitante.

// O painel exige message com no mínimo 5 chars. A landing trata message como
// opcional, então quando vier vazio mandamos um texto padrão.
const DEFAULT_MESSAGE = 'Contato via landing, sem mensagem.'

// Timeout pra não prender a resposta do visitante caso o painel esteja lento.
const FORWARD_TIMEOUT_MS = 5000

export type LeadForwardInput = {
  name: string
  email: string
  phone?: string
  vehicle?: string
  year?: string
  message?: string
  // Usa o id do contato local como chave de idempotência: retry/double-click
  // não duplica o lead no painel (janela de 24h do lado de lá).
  idempotencyKey?: string
}

export type LeadForwardResult =
  | { forwarded: true }
  | { forwarded: false; reason: 'not-configured' | 'network' | 'timeout' | `http-${number}` }

export async function forwardLeadToPainel(
  input: LeadForwardInput,
): Promise<LeadForwardResult> {
  const baseUrl = process.env.PAINEL_API_URL
  const token = process.env.LEADS_INGEST_TOKEN

  if (!baseUrl || !token) {
    // Sem config (dev local sem o painel rodando), pula o forward sem erro.
    console.warn('[painel-ingest] PAINEL_API_URL ou LEADS_INGEST_TOKEN ausente, pulando forward')
    return { forwarded: false, reason: 'not-configured' }
  }

  const message =
    input.message && input.message.trim().length >= 5
      ? input.message.trim()
      : DEFAULT_MESSAGE

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-lead-token': token,
  }
  if (input.idempotencyKey) {
    headers['idempotency-key'] = input.idempotencyKey
  }

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/leads`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        phone: input.phone ?? '',
        vehicle: input.vehicle ?? '',
        year: input.year ?? '',
        message,
      }),
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
    })

    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      console.error(`[painel-ingest] painel respondeu ${res.status}: ${detail}`)
      return { forwarded: false, reason: `http-${res.status}` }
    }

    return { forwarded: true }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'TimeoutError') {
      console.error('[painel-ingest] forward expirou (timeout)')
      return { forwarded: false, reason: 'timeout' }
    }
    console.error('[painel-ingest] forward falhou:', err)
    return { forwarded: false, reason: 'network' }
  }
}
