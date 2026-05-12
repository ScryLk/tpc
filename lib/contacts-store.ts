import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

const DATA_DIR = path.join(process.cwd(), '.data')
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json')

export type ContactStatus = 'pending' | 'accepted' | 'rejected'

export type Contact = {
  id: string
  createdAt: string
  name: string
  email: string
  phone?: string
  vehicle?: string
  year?: string
  message?: string
  status: ContactStatus
  rejectionReason?: string
  rejectionMessage?: string
  responseMessage?: string
  reviewedAt?: string
}

async function readAll(): Promise<Contact[]> {
  try {
    const buf = await fs.readFile(CONTACTS_FILE, 'utf-8')
    const raw = JSON.parse(buf) as Contact[]
    return raw.map((c) => ({ ...c, status: c.status ?? 'pending' }))
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw err
  }
}

async function writeAll(contacts: Contact[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(CONTACTS_FILE, JSON.stringify(contacts, null, 2), 'utf-8')
}

export async function addContact(
  data: Omit<Contact, 'id' | 'createdAt' | 'status'>
): Promise<Contact> {
  const contact: Contact = {
    ...data,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'pending',
  }
  const all = await readAll()
  all.push(contact)
  await writeAll(all)
  return contact
}

type StatusUpdate = {
  rejectionReason?: string
  rejectionMessage?: string
  responseMessage?: string
}

export async function updateContactStatus(
  id: string,
  status: ContactStatus,
  extras: StatusUpdate = {}
): Promise<Contact | null> {
  const all = await readAll()
  const idx = all.findIndex((c) => c.id === id)
  if (idx === -1) return null

  all[idx] = {
    ...all[idx],
    status,
    rejectionReason: status === 'rejected' ? extras.rejectionReason : undefined,
    rejectionMessage: status === 'rejected' ? extras.rejectionMessage : undefined,
    responseMessage: status === 'accepted' ? extras.responseMessage : all[idx].responseMessage,
    reviewedAt: new Date().toISOString(),
  }
  await writeAll(all)
  return all[idx]
}

export async function listContacts(): Promise<Contact[]> {
  const all = await readAll()
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}
