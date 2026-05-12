'use server'

import { revalidatePath } from 'next/cache'
import { updateContactStatus } from '@/lib/contacts-store'

export async function rejectContact(
  id: string,
  rejectionReason: string,
  rejectionMessage?: string
) {
  await updateContactStatus(id, 'rejected', { rejectionReason, rejectionMessage })
  revalidatePath('/admin/contatos')
}

export async function acceptContact(id: string, responseMessage: string) {
  await updateContactStatus(id, 'accepted', { responseMessage })
  revalidatePath('/admin/contatos')
}
