export type PaintFinishId = 'rosso-tpc' | 'nero-stealth' | 'grigio-titanio' | 'bianco-track'
export type TuneStageId = 'stock' | 'stage1' | 'stage2'

export type PaintFinish = {
  id: PaintFinishId
  name: string
  subtitle: string
  hex: string
  metalness: number
  roughness: number
  rimHex: string
}

export type TuneStageSpec = {
  id: TuneStageId
  label: string
  tag: string
  hp: number
  torque: number
  zeroToHundred: string
  boostNote: string
  description: string
  accentHex: string
  wheelSpeed: number
  ledIntensity: number
}

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'rosso-tpc',
    name: 'Rosso TPC',
    subtitle: 'Verniz tricamada assinatura',
    hex: '#cf1912',
    metalness: 0.78,
    roughness: 0.22,
    rimHex: '#c8cdd4',
  },
  {
    id: 'nero-stealth',
    name: 'Nero Stealth',
    subtitle: 'Preto metálico profundo',
    hex: '#14151a',
    metalness: 0.88,
    roughness: 0.18,
    rimHex: '#2c2f36',
  },
  {
    id: 'grigio-titanio',
    name: 'Grigio Titanio',
    subtitle: 'Titânio líquido acetinado',
    hex: '#6d737d',
    metalness: 0.92,
    roughness: 0.24,
    rimHex: '#1e2026',
  },
  {
    id: 'bianco-track',
    name: 'Bianco Track',
    subtitle: 'Pérola de estúdio',
    hex: '#d8dae0',
    metalness: 0.35,
    roughness: 0.18,
    rimHex: '#181a1f',
  },
]

export const TUNE_STAGES: TuneStageSpec[] = [
  {
    id: 'stock',
    label: 'Original',
    tag: 'Mapa de fábrica',
    hp: 570,
    torque: 55,
    zeroToHundred: '3.4 s',
    boostNote: 'Calibração padrão de montadora',
    description: 'Limite térmico conservador e curva de acelerador suavizada para homologação global.',
    accentHex: '#888888',
    wheelSpeed: 0.28,
    ledIntensity: 1.8,
  },
  {
    id: 'stage1',
    label: 'Stage 1',
    tag: '100% OBD-II',
    hp: 625,
    torque: 63,
    zeroToHundred: '3.1 s',
    boostNote: '+55 cv · +8 kgfm sem trocar peças',
    description: 'Mapa desenvolvido sobre o arquivo original da ECU com avanço de ignição e resposta linear.',
    accentHex: '#e1261c',
    wheelSpeed: 0.75,
    ledIntensity: 2.8,
  },
  {
    id: 'stage2',
    label: 'Stage 2',
    tag: 'Track & Downpipe',
    hp: 668,
    torque: 69,
    zeroToHundred: '2.9 s',
    boostNote: '+98 cv · +14 kgfm com escape e admissão',
    description: 'Calibração sob medida para hardware de alta vazão, cortes limpos e entrega máxima até a redline.',
    accentHex: '#ff4224',
    wheelSpeed: 1.45,
    ledIntensity: 4.0,
  },
]

export type StageSectionKey =
  | 'hero'
  | 'manifesto'
  | 'study'
  | 'chapters'
  | 'configurator'
  | 'lower'

export type StageMutableState = {
  scrollY: number
  scrollProgress: number
  velocity: number
  pointerX: number
  pointerY: number
  dragYaw: number
  isDraggingCar: boolean
  activeChapter: number
  finishId: PaintFinishId
  stageId: TuneStageId
  sectionOpacity: number
  activeSection: StageSectionKey
  sectionProgress: Record<StageSectionKey, number>
}

export const stageState: StageMutableState = {
  scrollY: 0,
  scrollProgress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  dragYaw: 0,
  isDraggingCar: false,
  activeChapter: 0,
  finishId: 'rosso-tpc',
  stageId: 'stage1',
  sectionOpacity: 1,
  activeSection: 'hero',
  sectionProgress: {
    hero: 0,
    manifesto: 0,
    study: 0,
    chapters: 0,
    configurator: 0,
    lower: 0,
  },
}

type Listener = () => void
const listeners = new Set<Listener>()
const scrollFrameListeners = new Set<Listener>()

export function subscribeStage(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function subscribeScrollFrame(listener: Listener): () => void {
  scrollFrameListeners.add(listener)
  listener()
  return () => {
    scrollFrameListeners.delete(listener)
  }
}

export function notifyScrollFrame() {
  scrollFrameListeners.forEach((l) => l())
}

export function setStageFinish(finishId: PaintFinishId) {
  if (stageState.finishId === finishId) return
  stageState.finishId = finishId
  listeners.forEach((l) => l())
}

export function setStageTune(stageId: TuneStageId) {
  if (stageState.stageId === stageId) return
  stageState.stageId = stageId
  const spec = TUNE_STAGES.find((s) => s.id === stageId)
  if (spec && typeof document !== 'undefined') {
    document.documentElement.style.setProperty('--acc', spec.accentHex)
  }
  listeners.forEach((l) => l())
}

export function setActiveChapter(idx: number, accentHex?: string) {
  if (stageState.activeChapter !== idx) {
    stageState.activeChapter = idx
    listeners.forEach((l) => l())
  }
  if (accentHex && typeof document !== 'undefined') {
    document.documentElement.style.setProperty('--acc', accentHex)
  }
}

export function getActiveFinish(): PaintFinish {
  return PAINT_FINISHES.find((f) => f.id === stageState.finishId) ?? PAINT_FINISHES[0]
}

export function getActiveTune(): TuneStageSpec {
  return TUNE_STAGES.find((s) => s.id === stageState.stageId) ?? TUNE_STAGES[1]
}
