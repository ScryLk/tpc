'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  useFBX,
  Environment,
  ContactShadows,
  PerspectiveCamera,
} from '@react-three/drei'
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'

class CarErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[CarScene] model failed to load, hiding car:', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

const MODEL_PATH = '/models/sportscar.fbx'

const TPC_RED = new THREE.Color('#e1261c')

function CameraLookAt({ target = [0, 0, 0] as [number, number, number] }) {
  const { camera } = useThree()
  useEffect(() => {
    camera.lookAt(target[0], target[1], target[2])
    camera.updateProjectionMatrix()
  }, [camera, target])
  return null
}

type CarProps = {
  scrollProgress?: number
  modelScale?: number
  yOffset?: number
}

function Car({ scrollProgress = 0, modelScale = 2, yOffset = -0.4 }: CarProps) {
  const fbx = useFBX(MODEL_PATH)
  const ref = useRef<THREE.Group>(null)

  const paintMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: TPC_RED,
        metalness: 0.85,
        roughness: 0.28,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.4,
      }),
    []
  )

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0a0a0c'),
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.3,
        thickness: 0.5,
        envMapIntensity: 1.5,
      }),
    []
  )

  const rubberMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0a0a0c'),
        metalness: 0,
        roughness: 0.92,
      }),
    []
  )

  const chromeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#8a8a90'),
        metalness: 0.95,
        roughness: 0.18,
        envMapIntensity: 1.6,
      }),
    []
  )

  const normFactor = useMemo(() => {
    fbx.rotation.set(-Math.PI / 2, 0, 0)
    fbx.updateMatrixWorld(true)

    const meshBox = new THREE.Box3()
    fbx.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh || !mesh.geometry) return
      mesh.geometry.computeBoundingBox()
      const localBox = mesh.geometry.boundingBox
      if (!localBox) return
      const worldBox = localBox.clone().applyMatrix4(mesh.matrixWorld)
      meshBox.union(worldBox)
    })

    const size = meshBox.getSize(new THREE.Vector3())
    const longest = Math.max(size.x, size.y, size.z) || 1

    const center = meshBox.getCenter(new THREE.Vector3())
    fbx.position.x = -center.x
    fbx.position.z = -center.z
    fbx.position.y = -meshBox.min.y

    return 1 / longest
  }, [fbx])

  useEffect(() => {
    fbx.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return

      mesh.castShadow = true
      mesh.receiveShadow = true

      const geo = mesh.geometry as THREE.BufferGeometry
      if (geo) {
        geo.deleteAttribute('normal')
        geo.computeVertexNormals()
      }

      const name = mesh.name.toLowerCase()
      if (name.includes('window') || name.includes('glass') || name.includes('windshield')) {
        mesh.material = glassMaterial
      } else if (name.includes('wheel') || name.includes('tire') || name.includes('tyre')) {
        mesh.material = rubberMaterial
      } else if (
        name.includes('rim') ||
        name.includes('chrome') ||
        name.includes('metal') ||
        name.includes('grill') ||
        name.includes('exhaust') ||
        name.includes('mirror') ||
        name.includes('handle')
      ) {
        mesh.material = chromeMaterial
      } else {
        mesh.material = paintMaterial
      }
    })
  }, [fbx, paintMaterial, glassMaterial, rubberMaterial, chromeMaterial])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y =
      state.clock.elapsedTime * 0.12 + scrollProgress * Math.PI * 0.6
  })

  return (
    <group ref={ref} position={[0, yOffset, 0]} scale={modelScale * normFactor}>
      <primitive object={fbx} />
    </group>
  )
}

type CarSceneProps = {
  className?: string
  scrollProgress?: number
  modelScale?: number
  yOffset?: number
}

export default function CarScene({
  className = '',
  scrollProgress = 0,
  modelScale,
  yOffset,
}: CarSceneProps) {
  const [modelAvailable, setModelAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch(MODEL_PATH, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return
        if (res.ok) {
          setModelAvailable(true)
          useFBX.preload(MODEL_PATH)
        } else {
          setModelAvailable(false)
        }
      })
      .catch(() => !cancelled && setModelAvailable(false))
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <CarErrorBoundary>
      <div className={`absolute inset-0 pointer-events-none ${className}`}>
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          shadows
        >
          <PerspectiveCamera makeDefault position={[4.5, 1.5, 5.5]} fov={28} />
          <CameraLookAt target={[0, 0, 0]} />

          <Suspense fallback={null}>
            <Environment preset="studio" environmentIntensity={0.7} />

            <directionalLight
              position={[6, 8, 4]}
              intensity={2.2}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-near={0.5}
              shadow-camera-far={20}
              shadow-camera-left={-5}
              shadow-camera-right={5}
              shadow-camera-top={5}
              shadow-camera-bottom={-5}
              color="#ffffff"
            />

            <directionalLight
              position={[-3, 2, -3]}
              intensity={0.6}
              color="#ffffff"
            />

            <pointLight
              position={[2, -1, 4]}
              intensity={0.5}
              color="#ff4030"
              distance={8}
            />

            <ambientLight intensity={0.15} />

            {modelAvailable && (
              <Car
                scrollProgress={scrollProgress}
                modelScale={modelScale}
                yOffset={yOffset}
              />
            )}

            <ContactShadows
              position={[0, -0.5, 0]}
              opacity={0.7}
              scale={10}
              blur={2.4}
              far={3}
              resolution={512}
              color="#000000"
            />
          </Suspense>
        </Canvas>
      </div>
    </CarErrorBoundary>
  )
}
