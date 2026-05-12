import { NextResponse } from 'next/server'
import { addContact } from '@/lib/contacts-store'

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

  try {
    const contact = await addContact({
      name,
      email,
      phone: String(body.phone ?? '').trim() || undefined,
      vehicle: String(body.vehicle ?? '').trim() || undefined,
      year: String(body.year ?? '').trim() || undefined,
      message: String(body.message ?? '').trim() || undefined,
    })
    return NextResponse.json({ ok: true, id: contact.id })
  } catch (err) {
    console.error('[api/contact] save failed:', err)
    return NextResponse.json({ error: 'Falha ao salvar' }, { status: 500 })
  }
}
