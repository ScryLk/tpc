'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type ContactModalCtx = {
  isOpen: boolean
  open: () => void
  close: () => void
}

const Ctx = createContext<ContactModalCtx | null>(null)

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  return <Ctx.Provider value={{ isOpen, open, close }}>{children}</Ctx.Provider>
}

export function useContactModal() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useContactModal must be used within ContactModalProvider')
  return ctx
}
