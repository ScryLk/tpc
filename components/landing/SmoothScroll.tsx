'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import {
  notifyScrollFrame,
  stageState,
  type StageSectionKey,
} from '@/lib/stage-store'

const SECTION_IDS: { key: StageSectionKey; id: string }[] = [
  { key: 'hero', id: 'hero' },
  { key: 'manifesto', id: 'manifesto' },
  { key: 'study', id: 'estudo' },
  { key: 'chapters', id: 'ganhos' },
  { key: 'configurator', id: 'configurador' },
  { key: 'lower', id: 'dispositivo' },
]

type SectionBox = {
  key: StageSectionKey
  top: number
  height: number
}

export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | null = null

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
      })
    }

    let rafId = 0
    let lastScrollY = -1
    let docHeight = 1
    let vh = window.innerHeight
    let boxes: SectionBox[] = []
    let lowerTop: number | null = null

    function measureLayout() {
      vh = window.innerHeight
      docHeight = Math.max(1, document.documentElement.scrollHeight - vh)
      const currentY = window.scrollY
      boxes = []
      lowerTop = null

      for (const { key, id } of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        const top = rect.top + currentY
        boxes.push({ key, top, height: rect.height })
        if (key === 'lower') lowerTop = top
      }
      // Force next frame update after resize
      lastScrollY = -1
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      stageState.pointerX = (e.clientX / window.innerWidth) * 2 - 1
      stageState.pointerY = (e.clientY / window.innerHeight) * 2 - 1
    }

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!target) return
      const hash = target.getAttribute('href')
      if (!hash || hash === '#') return
      const dest = document.querySelector(hash)
      if (!dest) return
      e.preventDefault()
      if (lenis) {
        lenis.scrollTo(dest as HTMLElement, { offset: -72, duration: 1.1 })
      } else {
        dest.scrollIntoView({ behavior: 'smooth' })
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', measureLayout, { passive: true })
    document.addEventListener('click', onAnchorClick)

    let resizeObs: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(measureLayout)
      resizeObs.observe(document.body)
    }

    const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

    function updateMetrics() {
      const scrollY = lenis ? lenis.scroll : window.scrollY
      const rawVel = lenis ? lenis.velocity : scrollY - (lastScrollY < 0 ? scrollY : lastScrollY)

      stageState.velocity = stageState.velocity * 0.82 + rawVel * 0.18
      if (Math.abs(stageState.velocity) < 0.02) stageState.velocity = 0

      // Skip all DOM work when completely idle
      if (Math.abs(scrollY - lastScrollY) < 0.05 && stageState.velocity === 0) {
        return
      }
      lastScrollY = scrollY

      const progress = clamp01(scrollY / docHeight)
      stageState.scrollY = scrollY
      stageState.scrollProgress = progress

      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4))

      let activeSection: StageSectionKey = 'hero'
      let maxVisibility = -1

      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i]
        const relTop = b.top - scrollY
        const relBottom = relTop + b.height
        const total = b.height + vh
        const seen = vh - relTop
        stageState.sectionProgress[b.key] = clamp01(seen / Math.max(1, total))

        const visibleTop = relTop > 0 ? relTop : 0
        const visibleBottom = relBottom < vh ? relBottom : vh
        const visibleHeight = visibleBottom - visibleTop
        if (visibleHeight > maxVisibility) {
          maxVisibility = visibleHeight
          activeSection = b.key
        }
      }

      stageState.activeSection = activeSection

      if (lowerTop !== null) {
        const lowerRelTop = lowerTop - scrollY
        const fadeStart = vh * 0.92
        const fadeEnd = vh * 0.25
        if (lowerRelTop <= fadeStart) {
          stageState.sectionOpacity = clamp01(
            (lowerRelTop - fadeEnd) / Math.max(1, fadeStart - fadeEnd)
          )
        } else {
          stageState.sectionOpacity = 1
        }
      } else {
        stageState.sectionOpacity = 1
      }

      notifyScrollFrame()
    }

    measureLayout()
    updateMetrics()

    function tick(time: number) {
      if (lenis) lenis.raf(time)
      updateMetrics()
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', measureLayout)
      document.removeEventListener('click', onAnchorClick)
      if (resizeObs) resizeObs.disconnect()
      if (lenis) lenis.destroy()
    }
  }, [])

  return null
}
