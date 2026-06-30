import { NextResponse } from 'next/server'
import { addContact } from '@/lib/contacts-store'
import { forwardLeadToPainel } from '@/lib/painel-ingest'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()

  if (!name || name.length < 2 || !/\p{L}/u.test(name)) {
    return NextResponse.json({ error: 'Nome inválido' }, { status: 400 })
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: 'E-mail inválido' }, { status: 400 })
  }

  const lead = {
    name,
    email,
    phone: String(body.phone ?? '').trim() || undefined,
    vehicle: String(body.vehicle ?? '').trim() || undefined,
    year: String(body.year ?? '').trim() || undefined,
    message: String(body.message ?? '').trim() || undefined,
  }

  let contact
  try {
    contact = await addContact(lead)
  } catch (err) {
    console.error('[api/contact] save failed:', err)
    return NextResponse.json({ error: 'Falha ao salvar' }, { status: 500 })
  }

  // Forward pro painel (best-effort). O lead já está salvo local, então uma
  // falha aqui não derruba a resposta: o contacts.json é o fallback. Usa o id
  // local como chave de idempotência pra não duplicar no painel em retry.
  const forward = await forwardLeadToPainel({ ...lead, idempotencyKey: contact.id })
  if (!forward.forwarded) {
    console.warn(`[api/contact] lead ${contact.id} não foi pro painel: ${forward.reason}`)
  }

  return NextResponse.json({ ok: true, id: contact.id, forwarded: forward.forwarded })
}
