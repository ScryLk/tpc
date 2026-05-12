'use client'

import { useEffect, useState } from 'react'

export function ScrollDot() {
  const [top, setTop] = useState(0)

  useEffect(() => {
    function update() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = docHeight > 0 ? window.scrollY / docHeight : 0
      const minY = 80
      const maxY = window.innerHeight - 80
      setTop(minY + (maxY - minY) * Math.min(scrolled, 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      className="fixed right-6 w-2 h-2 bg-red rounded-full z-[55] pointer-events-none transition-[top] duration-150 ease-linear hidden md:block"
      style={{ top: `${top}px`, boxShadow: '0 0 12px rgba(225, 38, 28, 0.5)' }}
    />
  )
}
