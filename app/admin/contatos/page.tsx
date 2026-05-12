import { listContacts } from '@/lib/contacts-store'
import { ContactsList } from './ContactsList'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Solicitações de contato — TPC Performance',
  robots: { index: false, follow: false },
}

export default async function ContatosAdminPage() {
  const contacts = await listContacts()
  const pending = contacts.filter((c) => c.status === 'pending').length

  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10">
        <header className="flex items-center justify-between mb-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-subtle mb-1">
              Admin
            </div>
            <h1 className="font-sans font-medium text-3xl tracking-tight">
              Solicitações de contato
            </h1>
          </div>
          <div className="text-sm text-ink-muted text-right">
            <div>
              <span className="font-mono text-2xl text-ink">{contacts.length}</span>{' '}
              no total
            </div>
            {pending > 0 && (
              <div className="text-red font-mono text-[11px] uppercase tracking-wider mt-0.5">
                {pending} pendente{pending > 1 ? 's' : ''}
              </div>
            )}
          </div>
        </header>

        <ContactsList contacts={contacts} />

        <footer className="mt-10 font-mono text-[10px] tracking-wider uppercase text-ink-subtle">
          Atualiza automaticamente após cada ação · Storage local em <code>.data/contacts.json</code>
        </footer>
      </div>
    </div>
  )
}
