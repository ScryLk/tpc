import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ContactModalProvider } from '@/lib/contact-modal'
import { ContactModal } from '@/components/contact/ContactModal'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
}

export const metadata: Metadata = {
  title: 'TPC Performance — Reprogramação de injeção eletrônica',
  description:
    'Reprogramação de ECU profissional. Mapas calibrados sob medida pra cada motor. Mais torque, mais resposta, sem improviso.',
  metadataBase: new URL('https://tpcperformance.com.br'),
  openGraph: {
    title: 'TPC Performance — Reprogramação de injeção eletrônica',
    description: 'Mais torque, mais resposta, sem improviso.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <ContactModalProvider>
          {children}
          <ContactModal />
        </ContactModalProvider>
      </body>
    </html>
  )
}
