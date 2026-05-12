'use client'

import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { useContactModal } from '@/lib/contact-modal'

export function Nav() {
  const { open } = useContactModal()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 backdrop-blur-md bg-bg/60 border-b border-line">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between">
        <Link href="/" className="block">
          <Logo size={44} priority />
        </Link>

        <button
          type="button"
          onClick={open}
          className="group relative overflow-hidden font-sans text-[13px] font-medium px-[22px] py-[10px] border border-red text-red rounded-tl-xl rounded-br-xl transition-colors duration-300 hover:text-ink cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
          />
          <span className="relative">Agendar</span>
        </button>
      </div>
    </nav>
  )
}
