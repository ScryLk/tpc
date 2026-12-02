'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Lightformer,
  PerspectiveCamera,
  useGLTF,
} from '@react-three/drei'
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import * as THREE from 'three'
import {
  getActiveFinish,
  getActiveTune,
  stageState,
  subscribeScrollFrame,
} from '@/lib/stage-store'

const MODEL_URL = '/models/ferrari.glb'
const DRACO_PATH = '/draco/'

useGLTF.preload(MODEL_URL, DRACO_PATH)

class StageErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[FerrariStage] WebGL scene fallback triggered:', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

type PoseTarget = {
  camPos: [number, number, number]
  lookAt: [number, number, number]
  carYaw: number
  carY: number
  carX: number
}

function getTargetPose(isCompact: boolean, aspect: number): PoseTarget {
  const sec = stageState.activeSection
  const p = stageState.sectionProgress

  if (isCompact) {
    // Scale camera distance inversely with narrow portrait aspect so the full 4.5m Ferrari fits nose-to-tail on 390px phones and 768px tablets
    const distScale = Math.max(1, 0.94 / Math.max(aspect, 0.42))
    if (sec === 'hero') {
      const t = p.hero
      return {
        camPos: [(4.4 - t * 0.3) * distScale, 1.45 * distScale * 0.72, (6.5 - t * 0.35) * distScale],
        lookAt: [0, 1.55 * distScale * 0.85, 0],
        carYaw: 2.38 + t * 0.55,
        carY: -0.35,
        carX: 0,
      }
    }
    if (sec === 'manifesto') {
      const t = p.manifesto
      return {
        camPos: [1.0 * distScale, 2.2 * distScale * 0.7, 7.2 * distScale],
        lookAt: [0, 0.55, 0],
        carYaw: 1.9 + t * 1.1,
        carY: -0.4,
        carX: 0,
      }
    }
    if (sec === 'study') {
      const t = p.study
      return {
        camPos: [4.3 * distScale, 1.55 * distScale * 0.72, 6.2 * distScale],
        lookAt: [0, 0.5, 0],
        carYaw: 2.2 + t * Math.PI * 0.85 + stageState.dragYaw,
        carY: -0.15,
        carX: 0,
      }
    }
    if (sec === 'chapters') {
      const t = p.chapters
      return {
        camPos: [4.2 * distScale, 1.65 * distScale * 0.72, 6.4 * distScale],
        lookAt: [0, 0.65, 0],
        carYaw: 1.5 + t * Math.PI * 1.1,
        carY: -0.3,
        carX: 0,
      }
    }
    // Configurator on mobile/tablet: frame entire Ferrari nose-to-tail in upper studio window above control card
    return {
      camPos: [4.5 * distScale, 1.45 * distScale * 0.72, 6.35 * distScale],
      lookAt: [0, -1.15 * distScale * 0.75, 0],
      carYaw: 2.38 + stageState.dragYaw,
      carY: 0.25,
      carX: 0,
    }
  }

  if (sec === 'hero') {
    const t = p.hero
    return {
      camPos: [4.85 - t * 0.45, 1.52 + t * 0.14, 6.25 - t * 0.4],
      lookAt: [0, 1.02, 0],
      carYaw: 2.48 + t * 0.28,
      carY: -0.45,
      carX: 0,
    }
  }

  if (sec === 'manifesto') {
    const t = p.manifesto
    return {
      camPos: [0.4, 2.5 - t * 0.3, 7.1 - t * 0.5],
      lookAt: [0, 0.55, 0],
      carYaw: 1.9 + t * 0.85,
      carY: -0.58,
      carX: 0,
    }
  }

  if (sec === 'study') {
    const t = p.study
    return {
      camPos: [4.8, 1.62, 5.4],
      lookAt: [0, 0.54, 0],
      carYaw: 2.3 + t * Math.PI * 0.72 + stageState.dragYaw,
      carY: -0.42,
      carX: 0,
    }
  }

  if (sec === 'chapters') {
    const ch = stageState.activeChapter
    if (ch === 0) {
      return {
        camPos: [4.65, 1.38, 5.85],
        lookAt: [-1.18, 0.54, 0],
        carYaw: 2.42 + stageState.dragYaw * 0.4,
        carY: -0.34,
        carX: 0.48,
      }
    }
    if (ch === 1) {
      return {
        camPos: [6.4, 1.15, 0.85],
        lookAt: [0, 0.5, 1.05],
        carYaw: 0.08 + stageState.dragYaw * 0.4,
        carY: -0.34,
        carX: 0.25,
      }
    }
    if (ch === 2) {
      return {
        camPos: [4.65, 1.36, 5.65],
        lookAt: [-1.15, 0.54, 0],
        carYaw: -0.55 + stageState.dragYaw * 0.4,
        carY: -0.34,
        carX: 0.48,
      }
    }
    return {
      camPos: [4.1, 3.25, 4.75],
      lookAt: [-0.95, 0.42, 0],
      carYaw: 2.15 + stageState.dragYaw * 0.4,
      carY: -0.38,
      carX: 0.4,
    }
  }

  // Configurator (studio turntable, full car visible nose-to-tail on right half)
  return {
    camPos: [5.95, 1.56, 7.1],
    lookAt: [-1.42, 0.54, 0],
    carYaw: 2.38 + stageState.dragYaw,
    carY: -0.3,
    carX: 0.48,
  }
}

function FerrariModel() {
  const { scene } = useGLTF(MODEL_URL, DRACO_PATH)
  const rootRef = useRef<THREE.Group>(null)
  const rimLightRef = useRef<THREE.PointLight>(null)
  const { camera, size } = useThree()

  const lookTarget = useMemo(() => new THREE.Vector3(0, 1.02, 0), [])
  const tmpColor = useMemo(() => new THREE.Color(), [])
  const tmpRimColor = useMemo(() => new THREE.Color(), [])

  const materials = useMemo(() => {
    const body = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#cf1912'),
      metalness: 0.78,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      envMapIntensity: 2.1,
    })

    // Physical clearcoat tinted glass WITHOUT transmission pass (avoids full extra 338k-vert scene render per frame)
    const glass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#141821'),
      metalness: 0.25,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      envMapIntensity: 2.6,
    })

    const projectorGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef4ff'),
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      envMapIntensity: 2.3,
    })

    const rim = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c8cdd4'),
      metalness: 0.96,
      roughness: 0.16,
      envMapIntensity: 1.9,
    })

    const brakeRotor = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5a5e68'),
      metalness: 0.88,
      roughness: 0.34,
      envMapIntensity: 1.2,
    })

    const caliper = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e1261c'),
      metalness: 0.45,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.4,
    })

    const taillight = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ff1c14'),
      emissive: new THREE.Color('#ff1910'),
      emissiveIntensity: 2.6,
      roughness: 0.14,
      metalness: 0.1,
      toneMapped: false,
    })

    const headlightLed = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffffff'),
      emissive: new THREE.Color('#dceaff'),
      emissiveIntensity: 2.5,
      roughness: 0.1,
      toneMapped: false,
    })

    const tire = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#111216'),
      metalness: 0.02,
      roughness: 0.88,
      envMapIntensity: 0.45,
    })

    const carbon = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#18191e'),
      metalness: 0.35,
      roughness: 0.26,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.6,
    })

    const chrome = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#eceef2'),
      metalness: 1.0,
      roughness: 0.06,
      envMapIntensity: 2.3,
    })

    const darkMetal = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#202229'),
      metalness: 0.8,
      roughness: 0.32,
      envMapIntensity: 1.2,
    })

    const leather = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#16161a'),
      metalness: 0.04,
      roughness: 0.68,
      envMapIntensity: 0.5,
    })

    const redTrim = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b81a14'),
      metalness: 0.08,
      roughness: 0.52,
      envMapIntensity: 0.6,
    })

    const yellowAccent = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d4a62a'),
      metalness: 0.55,
      roughness: 0.28,
      envMapIntensity: 1.3,
    })

    return {
      body,
      glass,
      projectorGlass,
      rim,
      brakeRotor,
      caliper,
      taillight,
      headlightLed,
      tire,
      carbon,
      chrome,
      darkMetal,
      leather,
      redTrim,
      yellowAccent,
    }
  }, [])

  const wheelsRef = useRef<THREE.Object3D[]>([])

  const preparedScene = useMemo(() => {
    const clone = scene.clone(true)
    const wheels: THREE.Object3D[] = []

    clone.traverse((obj) => {
      const name = obj.name.toLowerCase()
      if (
        name === 'wheel_fl' ||
        name === 'wheel_fr' ||
        name === 'wheel_rl' ||
        name === 'wheel_rr'
      ) {
        wheels.push(obj)
      }

      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return

      // Grounding is handled by baked ContactShadows (frames={1}) to avoid real-time 338k shadow pass
      mesh.castShadow = false
      mesh.receiveShadow = false

      const matName = Array.isArray(mesh.material)
        ? ''
        : (mesh.material?.name ?? '').toLowerCase()

      if (name === 'body' || matName === 'body_color') {
        mesh.material = materials.body
      } else if (name === 'glass' || matName === 'glass_gray') {
        mesh.material = materials.glass
      } else if (name === 'lights' || matName === 'projector_glass') {
        mesh.material = materials.projectorGlass
      } else if (name === 'leds' || matName === 'turn_signal_led') {
        mesh.material = materials.headlightLed
      } else if (name === 'lights_red' || name === 'steering_red_lights') {
        mesh.material = materials.taillight
      } else if (name === 'brakes') {
        mesh.material = materials.caliper
      } else if (name === 'brake') {
        mesh.material = materials.brakeRotor
      } else if (name.startsWith('rim_') || name === 'wheel') {
        mesh.material = materials.rim
      } else if (name === 'tire' || name === 'grills' || name === 'wipers') {
        mesh.material = materials.tire
      } else if (name.includes('carbon') || matName === 'carbon_fiber') {
        mesh.material = materials.carbon
      } else if (name === 'chrome' || matName === 'metal_chrome') {
        mesh.material = materials.chrome
      } else if (name === 'trim' || name === 'steering_trim') {
        mesh.material = materials.redTrim
      } else if (
        name.includes('leather') ||
        name.includes('interior') ||
        name === 'carpet' ||
        name === 'steering_column'
      ) {
        mesh.material = materials.leather
      } else if (name === 'yellow_trim' || name === 'centre' || name === 'steering_centre') {
        mesh.material = materials.yellowAccent
      } else {
        mesh.material = materials.darkMetal
      }
    })

    clone.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(clone)
    const center = box.getCenter(new THREE.Vector3())
    clone.position.set(-center.x, -box.min.y, -center.z)

    wheelsRef.current = wheels
    return clone
  }, [scene, materials])

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [materials])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const isCompact = size.width < 1024
    const aspect = size.width / Math.max(1, size.height)
    const pose = getTargetPose(isCompact, aspect)
    const finish = getActiveFinish()
    const tune = getActiveTune()

    // Smooth PBR finish transitions
    tmpColor.set(finish.hex)
    materials.body.color.lerp(tmpColor, 1 - Math.exp(-delta * 6))
    materials.body.metalness = THREE.MathUtils.damp(
      materials.body.metalness,
      finish.metalness,
      5,
      delta
    )
    materials.body.roughness = THREE.MathUtils.damp(
      materials.body.roughness,
      finish.roughness,
      5,
      delta
    )

    tmpRimColor.set(finish.rimHex)
    materials.rim.color.lerp(tmpRimColor, 1 - Math.exp(-delta * 6))

    const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.06
    materials.taillight.emissiveIntensity = THREE.MathUtils.damp(
      materials.taillight.emissiveIntensity,
      tune.ledIntensity * pulse,
      5,
      delta
    )

    if (rimLightRef.current) {
      const targetRim =
        stageState.stageId === 'stage2' ? 3.8 : stageState.stageId === 'stage1' ? 2.2 : 1.0
      rimLightRef.current.intensity = THREE.MathUtils.damp(
        rimLightRef.current.intensity,
        targetRim,
        4,
        delta
      )
    }

    const px = stageState.pointerX * 0.2
    const py = stageState.pointerY * 0.08

    camera.position.x = THREE.MathUtils.damp(camera.position.x, pose.camPos[0] + px, 4.2, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pose.camPos[1] - py, 4.2, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, pose.camPos[2], 4.2, delta)

    lookTarget.x = THREE.MathUtils.damp(lookTarget.x, pose.lookAt[0], 4.5, delta)
    lookTarget.y = THREE.MathUtils.damp(lookTarget.y, pose.lookAt[1], 4.5, delta)
    lookTarget.z = THREE.MathUtils.damp(lookTarget.z, pose.lookAt[2], 4.5, delta)
    camera.lookAt(lookTarget)

    if (rootRef.current) {
      const idleSpin = isCompact
        ? state.clock.elapsedTime * 0.16
        : stageState.activeSection === 'hero' || stageState.activeSection === 'configurator'
        ? Math.sin(state.clock.elapsedTime * 0.45) * 0.05
        : 0

      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        pose.carYaw + idleSpin,
        4.6,
        delta
      )
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        pose.carY,
        4.5,
        delta
      )
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        pose.carX,
        4.5,
        delta
      )
    }

    const wheelDelta = (tune.wheelSpeed + Math.abs(stageState.velocity) * 0.08) * delta
    for (const w of wheelsRef.current) {
      w.rotation.x -= wheelDelta
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[4.85, 1.52, 6.25]} fov={30} near={0.1} far={80} />

      {/* Baked automotive studio softbox cubemap (computed once at startup) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#ffffff"
          scale={[11, 2.2, 1]}
          position={[0, 6.2, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#dce8ff"
          scale={[9, 0.9, 1]}
          position={[0, 4.6, -4.5]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#f4f6fb"
          scale={[12, 1.35, 1]}
          position={[-6.8, 2.2, 0.5]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#f4f6fb"
          scale={[12, 1.35, 1]}
          position={[6.8, 2.2, 0.5]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#ffffff"
          scale={[6.5, 2.2, 1]}
          position={[4.2, 2.6, 6.8]}
          rotation={[0, -Math.PI + 0.5, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#e1261c"
          scale={[8.5, 1.1, 1]}
          position={[0, 1.25, -6.8]}
          rotation={[0, 0, 0]}
        />
      </Environment>

      {/* Lightweight direct studio lights (no per-frame shadow map overhead) */}
      <directionalLight position={[5.5, 8.5, 5.5]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.85} color="#dbe6ff" />
      <pointLight
        ref={rimLightRef}
        position={[0, 0.9, -3.6]}
        intensity={2.2}
        distance={8}
        color="#ff261b"
      />
      <ambientLight intensity={0.2} />

      <group ref={rootRef} position={[0, -0.45, 0]}>
        <primitive object={preparedScene} />
        {/* Baked once (frames={1}) and moves with the car group */}
        <ContactShadows
          frames={1}
          position={[0, 0.004, 0]}
          opacity={0.85}
          scale={10}
          blur={2.4}
          far={2.4}
          resolution={256}
          color="#000000"
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
          <ringGeometry args={[2.55, 2.575, 72]} />
          <meshBasicMaterial color="#e1261c" transparent opacity={0.22} />
        </mesh>
      </group>
    </>
  )
}

export default function FerrariStage() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [canvasActive, setCanvasActive] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const activeRef = useRef(true)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    let lastOp = -1
    return subscribeScrollFrame(() => {
      const op = stageState.sectionOpacity
      if (wrapRef.current && Math.abs(op - lastOp) > 0.002) {
        lastOp = op
        wrapRef.current.style.opacity = op.toFixed(3)
        wrapRef.current.style.visibility = op < 0.01 ? 'hidden' : 'visible'
      }
      const shouldBeActive = op >= 0.01
      if (shouldBeActive !== activeRef.current) {
        activeRef.current = shouldBeActive
        setCanvasActive(shouldBeActive)
      }
    })
  }, [])

  return (
    <StageErrorBoundary>
      <div
        ref={wrapRef}
        aria-hidden="true"
        className="fixed inset-0 z-[2] pointer-events-none"
      >
        <div className="studio-ambient absolute inset-0 pointer-events-none" />
        <Canvas
          frameloop={canvasActive ? 'always' : 'never'}
          dpr={isMobile ? 1 : [1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
        >
          <Suspense fallback={null}>
            <FerrariModel />
          </Suspense>
        </Canvas>
      </div>
    </StageErrorBoundary>
  )
}
