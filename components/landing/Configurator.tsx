'use client'

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import {
  PAINT_FINISHES,
  TUNE_STAGES,
  setStageFinish,
  setStageTune,
  stageState,
  subscribeStage,
  type PaintFinishId,
  type TuneStageId,
} from '@/lib/stage-store'
import { useContactModal } from '@/lib/contact-modal'

export function Configurator() {
  const { open } = useContactModal()
  const [finishId, setFinishId] = useState<PaintFinishId>(stageState.finishId)
  const [stageId, setStageId] = useState<TuneStageId>(stageState.stageId)

  const isDragging = useRef(false)
  const lastX = useRef(0)

  useEffect(() => {
    return subscribeStage(() => {
      setFinishId(stageState.finishId)
      setStageId(stageState.stageId)
    })
  }, [])

  const currentFinish =
    PAINT_FINISHES.find((f) => f.id === finishId) ?? PAINT_FINISHES[0]
  const currentStage =
    TUNE_STAGES.find((s) => s.id === stageId) ?? TUNE_STAGES[1]

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    isDragging.current = true
    stageState.isDraggingCar = true
    lastX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    const dx = e.clientX - lastX.current
    lastX.current = e.clientX
    stageState.dragYaw += dx * 0.009
  }

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    isDragging.current = false
    stageState.isDraggingCar = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <section
      id="configurador"
      className="relative z-[5] scroll-mt-24 pt-20 pb-24 lg:pt-20 lg:pb-28 lg:min-h-screen flex flex-col lg:flex-row lg:items-center border-t border-line"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 w-full grid grid-cols-1 lg:grid-cols-[minmax(0,450px)_1fr] gap-6 lg:gap-10 items-center">
        {/* Mobile & tablet live 360 3D Ferrari turntable window right above controls */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="lg:hidden relative h-[250px] sm:h-[300px] w-full flex items-start justify-center pt-1 touch-pan-y select-none cursor-grab active:cursor-grabbing"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-bg/70 backdrop-blur-sm font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-red" />
            <span>Arraste para girar 360°</span>
          </div>
        </div>

        {/* Left interactive control deck */}
        <div className="glass-chip rounded-3xl p-6 md:p-7 max-w-[560px] lg:max-w-none mx-auto lg:mx-0 w-full">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-red">
              Estúdio 3D interativo
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
              FERRARI 458 SPIDER
            </span>
          </div>

          <h2 className="font-sans font-normal text-[clamp(26px,3vw,42px)] leading-[1.06] tracking-[-0.03em] mb-2.5">
            Configure o <em className="editorial-accent text-red">mapa</em> e veja reagir.
          </h2>

          <p className="text-[13.5px] text-ink-muted leading-relaxed mb-5">
            Alterne entre calibração original, Stage 1 ou Stage 2 e gire o carro livremente em 360 graus.
          </p>

          {/* Stage tabs (Liquid Glass segmented capsule, 44px touch targets) */}
          <div className="mb-4">
            <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle mb-2.5">
              Nível de calibração
            </div>
            <div className="lg-segment-track grid grid-cols-3 gap-1.5 p-1 rounded-full">
              {TUNE_STAGES.map((st) => {
                const active = st.id === stageId
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageTune(st.id)}
                    className={`min-h-[44px] px-3 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'lg-segment-pill'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {st.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Live dyno readout */}
          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-bg/70 border border-line mb-4">
            <div>
              <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-ink-subtle mb-1">
                Potência
              </div>
              <div className="font-sans font-medium text-2xl md:text-[26px] tracking-tight tabular-nums text-ink">
                {currentStage.hp}
                <span className="text-xs text-red ml-1">cv</span>
              </div>
            </div>
            <div className="border-l border-line pl-3">
              <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-ink-subtle mb-1">
                Torque
              </div>
              <div className="font-sans font-medium text-2xl md:text-[26px] tracking-tight tabular-nums text-ink">
                {currentStage.torque}
                <span className="text-xs text-red ml-1">kgfm</span>
              </div>
            </div>
            <div className="border-l border-line pl-3">
              <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-ink-subtle mb-1">
                0 a 100
              </div>
              <div className="font-sans font-medium text-2xl md:text-[26px] tracking-tight tabular-nums text-ink">
                {currentStage.zeroToHundred}
              </div>
            </div>
          </div>

          <div className="text-xs text-ink-muted leading-relaxed mb-4">
            <span className="text-ink font-medium">{currentStage.boostNote}.</span>{' '}
            {currentStage.description}
          </div>

          {/* Paint finish selector (all viewports, live PBR 3D transition, 44px touch height) */}
          <div className="mb-5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle mb-2.5">
              <span>Acabamento</span>
              <span className="text-ink">{currentFinish.name}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {PAINT_FINISHES.map((fin) => {
                const active = fin.id === finishId
                return (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => setStageFinish(fin.id)}
                    aria-label={fin.name}
                    className={`flex items-center justify-center gap-2 min-h-[44px] px-2 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'border-ink bg-white/[0.07]'
                        : 'border-line bg-bg/50 hover:border-line-strong'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: fin.hex }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={open}
            className="lg-btn-primary w-full py-3.5 px-6 rounded-full text-sm font-medium cursor-pointer"
          >
            <span>Simular ganho no meu carro</span>
          </button>
        </div>

        {/* Right 360 drag stage over persistent 3D Ferrari */}
        <div
          data-cursor="drag"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="hidden lg:flex relative h-[520px] items-start justify-end p-4 touch-pan-y select-none cursor-grab active:cursor-grabbing"
        >
          <div className="drag-spin w-[84px] h-[84px] border border-red/80 rounded-full flex items-center justify-center font-mono text-[10px] tracking-wider text-red uppercase pointer-events-none bg-bg/50 backdrop-blur-sm">
            <span>360° ✦</span>
          </div>
        </div>
      </div>
    </section>
  )
}
