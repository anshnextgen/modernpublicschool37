import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, OrbitControls, Sparkles as DreiSparkles } from '@react-three/drei'
import { CREST_GOLD_DATA_URI } from '../../data/crestDataUri'
import * as THREE from 'three'
import { canUseWebGL, cn, prefersReducedMotion } from '../../lib/utils'

export interface LightLifeLoveSceneProps {
  className?: string
}

interface ErrorBoundaryState {
  hasError: boolean
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(): void {
    // Gracefully degrade to the CSS armillary fallback
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function createStarSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  )
  grad.addColorStop(0, 'rgba(255, 248, 224, 1)')
  grad.addColorStop(0.28, 'rgba(238, 212, 143, 0.85)')
  grad.addColorStop(0.65, 'rgba(200, 155, 60, 0.22)')
  grad.addColorStop(1, 'rgba(200, 155, 60, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function OrbitBeads({
  radius,
  count,
  color,
  size = 0.055,
}: {
  radius: number
  count: number
  color: string
  size?: number
}) {
  const positions = useMemo(() => {
    const arr: [number, number, number][] = []
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2
      arr.push([Math.cos(theta) * radius, Math.sin(theta) * radius, 0])
    }
    return arr
  }, [radius, count])

  return (
    <>
      {positions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 3 === 0 ? size * 1.25 : size, 12, 12]} />
          <meshStandardMaterial
            color={color}
            metalness={0.85}
            roughness={0.18}
            emissive={color}
            emissiveIntensity={idx % 3 === 0 ? 0.35 : 0.12}
          />
        </mesh>
      ))}
    </>
  )
}

function ConstellationParticles() {
  const pointsRef = useRef<THREE.Points>(null)

  const { geometry, sprite } = useMemo(() => {
    const count = 88
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const gold = new THREE.Color('#DFB95E')
    const ivory = new THREE.Color('#FAF7F2')
    const emerald = new THREE.Color('#6BB896')

    // Deterministic spherical shell distribution for crisp visual balance
    for (let i = 0; i < count; i++) {
      const t = i + 0.5
      const phi = Math.acos(1 - (2 * t) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * t
      const pseudo = Math.sin(i * 12.9898) * 43758.5453
      const frac = pseudo - Math.floor(pseudo)
      const r = 2.35 + frac * 1.35

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.92
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)

      const palette = i % 5 === 0 ? ivory : i % 7 === 0 ? emerald : gold
      colors[i * 3] = palette.r
      colors[i * 3 + 1] = palette.g
      colors[i * 3 + 2] = palette.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return { geometry: geo, sprite: createStarSpriteTexture() }
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
      sprite?.dispose()
    }
  }, [geometry, sprite])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.06
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.08
    }
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.14}
        map={sprite ?? undefined}
        vertexColors
        transparent
        opacity={0.9}
        alphaTest={0.02}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function CrestMedallion() {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const groupRef = useRef<THREE.Group>(null)

  useEffect(() => {
    let active = true
    let loadedTex: THREE.Texture | null = null
    const loader = new THREE.TextureLoader()

    loader.load(
      CREST_GOLD_DATA_URI,
      (tex) => {
        if (!active) {
          tex.dispose()
          return
        }
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = 4
        tex.needsUpdate = true
        loadedTex = tex
        setTexture(tex)
      },
      undefined,
      () => {
        // Keep rendering the sculptural medallion rim cleanly if asset fails
      }
    )

    return () => {
      active = false
      if (loadedTex) loadedTex.dispose()
    }
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.position.y = Math.sin(t * 1.15) * 0.045
  })

  return (
    <group ref={groupRef}>
      {/* Brushed antique-gold outer medallion bezel */}
      <mesh>
        <torusGeometry args={[0.58, 0.028, 20, 64]} />
        <meshStandardMaterial
          color="#DFB95E"
          metalness={0.92}
          roughness={0.16}
          emissive="#C89B3C"
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Deep forest backing coin for crisp crest legibility from every angle */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.036, 48]} />
        <meshStandardMaterial
          color="#0F2E22"
          metalness={0.35}
          roughness={0.45}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Subtle inner gold halo ring */}
      <mesh position={[0, 0, 0.02]}>
        <ringGeometry args={[0.505, 0.535, 48]} />
        <meshStandardMaterial
          color="#EED48F"
          metalness={0.9}
          roughness={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0, -0.02]} rotation={[0, Math.PI, 0]}>
        <ringGeometry args={[0.505, 0.535, 48]} />
        <meshStandardMaterial
          color="#EED48F"
          metalness={0.9}
          roughness={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Front & back real school crest textures (never mirrored on reverse) */}
      {texture && (
        <>
          <mesh position={[0, 0, 0.026]}>
            <circleGeometry args={[0.49, 48]} />
            <meshBasicMaterial
              map={texture}
              transparent
              alphaTest={0.04}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0, -0.026]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.49, 48]} />
            <meshBasicMaterial
              map={texture}
              transparent
              alphaTest={0.04}
              toneMapped={false}
            />
          </mesh>
        </>
      )}
    </group>
  )
}

function AstrolabeTicks({ radius }: { radius: number }) {
  const instRef = useRef<THREE.InstancedMesh>(null)
  const count = 60

  useEffect(() => {
    const mesh = instRef.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const major = i % 5 === 0
      dummy.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius)
      dummy.rotation.set(0, -a, 0)
      dummy.scale.set(major ? 2.4 : 1.0, major ? 1.8 : 1.0, 1.0)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [radius])

  return (
    <group>
      <mesh>
        <torusGeometry args={[radius, 0.01, 10, 72]} />
        <meshStandardMaterial
          color="#C89B3C"
          metalness={0.9}
          roughness={0.22}
          transparent
          opacity={0.55}
        />
      </mesh>
      <instancedMesh ref={instRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.045, 0.012, 0.012]} />
        <meshStandardMaterial color="#EED48F" metalness={0.95} roughness={0.18} />
      </instancedMesh>
    </group>
  )
}

function ArmillarySculpture({ activePillar }: { activePillar: 'light' | 'life' | 'love' | null }) {
  const rootRef = useRef<THREE.Group>(null)
  const goldRingRef = useRef<THREE.Group>(null)
  const emeraldRingRef = useRef<THREE.Group>(null)
  const loveRingRef = useRef<THREE.Group>(null)
  const octaRef = useRef<THREE.Group>(null)
  const glassRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.getElapsedTime()

    // Gentle pointer-responsive tilt on desktop
    if (rootRef.current) {
      const targetRotX = state.pointer.y * 0.22
      const targetRotZ = -state.pointer.x * 0.14
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.045
      )
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        0.045
      )
    }

    // Counter-rotating Light · Life · Love orbital rings
    if (goldRingRef.current) {
      goldRingRef.current.rotation.z += dt * 0.14
      goldRingRef.current.rotation.y += dt * 0.08
    }
    if (emeraldRingRef.current) {
      emeraldRingRef.current.rotation.x -= dt * 0.19
      emeraldRingRef.current.rotation.z -= dt * 0.11
    }
    if (loveRingRef.current) {
      loveRingRef.current.rotation.y -= dt * 0.24
      loveRingRef.current.rotation.x += dt * 0.12
    }

    // Luminous faceted golden octahedron & translucent glass icosahedron shell
    if (octaRef.current) {
      octaRef.current.rotation.y = t * 0.32
      octaRef.current.rotation.x = Math.sin(t * 0.45) * 0.25
      const pulse = 1 + Math.sin(t * 1.6) * 0.035
      octaRef.current.scale.setScalar(pulse)
    }
    if (glassRef.current && wireRef.current) {
      glassRef.current.rotation.y = -t * 0.12
      glassRef.current.rotation.z = t * 0.06
      wireRef.current.rotation.copy(glassRef.current.rotation)
    }
  })

  return (
    <group ref={rootRef}>
      {/* LIGHT — Outer Antique Gold Orbital Ring */}
      <group ref={goldRingRef} rotation={[Math.PI * 0.34, 0.22, 0.12]}>
        <mesh>
          <torusGeometry args={[2.06, 0.048, 16, 72]} />
          <meshStandardMaterial
            color="#DFB95E"
            metalness={0.94}
            roughness={0.16}
            emissive={activePillar === 'light' ? '#F3CB66' : '#A47921'}
            emissiveIntensity={activePillar === 'light' ? 0.78 : activePillar ? 0.06 : 0.2}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.92, 0.012, 12, 128]} />
          <meshStandardMaterial
            color="#EED48F"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
        <OrbitBeads radius={2.06} count={12} color="#EED48F" size={0.05} />
      </group>

      {/* LIFE — Middle Deep Emerald Orbital Ring */}
      <group ref={emeraldRingRef} rotation={[-Math.PI * 0.28, 0.58, 0.4]}>
        <mesh>
          <torusGeometry args={[1.64, 0.044, 24, 112]} />
          <meshStandardMaterial
            color="#296B50"
            metalness={0.72}
            roughness={0.22}
            emissive={activePillar === 'life' ? '#46B380' : '#153A2B'}
            emissiveIntensity={activePillar === 'life' ? 0.9 : activePillar ? 0.1 : 0.35}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.53, 0.01, 12, 96]} />
          <meshStandardMaterial
            color="#73B799"
            metalness={0.78}
            roughness={0.24}
          />
        </mesh>
        <OrbitBeads radius={1.64} count={6} color="#7CC4A4" size={0.052} />
      </group>

      {/* LOVE — Inner Crimson / Rose Gold Orbital Ring */}
      <group ref={loveRingRef} rotation={[Math.PI * 0.46, -0.45, -0.25]}>
        <mesh>
          <torusGeometry args={[1.28, 0.038, 22, 96]} />
          <meshStandardMaterial
            color="#A8454A"
            metalness={0.82}
            roughness={0.2}
            emissive={activePillar === 'love' ? '#D6656C' : '#6E2328'}
            emissiveIntensity={activePillar === 'love' ? 0.92 : activePillar ? 0.1 : 0.34}
          />
        </mesh>
        <OrbitBeads radius={1.28} count={4} color="#DFB95E" size={0.048} />
      </group>

      {/* Fixed delicate horizon meridian with 60 engraved brass astrolabe tick marks */}
      <AstrolabeTicks radius={2.28} />

      {/* Luminous faceted amber/gold octahedron heart framing the crest */}
      <group ref={octaRef}>
        <mesh>
          <octahedronGeometry args={[0.82, 0]} />
          <meshPhysicalMaterial
            color="#DFB95E"
            emissive="#C89B3C"
            emissiveIntensity={0.55}
            metalness={0.35}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transparent
            opacity={0.24}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.84, 0]} />
          <meshBasicMaterial
            color="#EED48F"
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>
      </group>

      {/* Soft translucent outer glass icosahedron shell */}
      <mesh ref={glassRef}>
        <icosahedronGeometry args={[1.04, 0]} />
        <meshPhysicalMaterial
          color="#FAF7F2"
          metalness={0.08}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.05}
          ior={1.45}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.045, 0]} />
        <meshBasicMaterial
          color="#DFB95E"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>

      {/* Real MPS sector 37 crest coin suspended at the sanctuary core */}
      <CrestMedallion />

      {/* Lightweight gold & ivory constellation */}
      <ConstellationParticles />
    </group>
  )
}

function TouchActionAndContextGuard({
  onContextLost,
}: {
  onContextLost: () => void
}) {
  const { gl } = useThree()

  useEffect(() => {
    const dom = gl.domElement
    // Ensure OrbitControls cannot trap vertical page scrolling on touch devices
    dom.style.touchAction = 'pan-y'
    const rafId = requestAnimationFrame(() => {
      dom.style.touchAction = 'pan-y'
    })

    const handleContextLost = (e: Event) => {
      e.preventDefault()
      onContextLost()
    }

    dom.addEventListener('webglcontextlost', handleContextLost, false)
    return () => {
      cancelAnimationFrame(rafId)
      dom.removeEventListener('webglcontextlost', handleContextLost, false)
    }
  }, [gl, onContextLost])

  return null
}

function ArmillaryCssFallback({ reduced }: { reduced?: boolean }) {
  return (
    <div
      className="relative flex h-full min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#C89B3C]/30 bg-[radial-gradient(circle_at_50%_48%,rgba(200,155,60,0.22),rgba(15,46,34,0.92)_56%,rgba(9,28,21,0.98)_100%)] p-6"
      role="img"
      aria-label="Modern Public School motto sanctuary: Light, Life, Love"
    >
      {/* Subtle CSS Orbital Rings */}
      <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center">
        <div
          className={cn(
            'absolute inset-0 rounded-full border-2 border-[#DFB95E]/75 shadow-[0_0_24px_rgba(223,185,94,0.28)]',
            !reduced && 'animate-[spin_26s_linear_infinite]'
          )}
          style={{ transform: 'rotateX(62deg) rotateY(16deg)' }}
        />
        <div
          className={cn(
            'absolute inset-4 rounded-full border-2 border-[#296B50]/85 shadow-[0_0_20px_rgba(41,107,80,0.35)]',
            !reduced && 'animate-[spin_20s_linear_infinite_reverse]'
          )}
          style={{ transform: 'rotateX(56deg) rotateY(-38deg)' }}
        />
        <div
          className={cn(
            'absolute inset-8 rounded-full border-2 border-[#A8454A]/80 shadow-[0_0_18px_rgba(168,69,74,0.32)]',
            !reduced && 'animate-[spin_15s_linear_infinite]'
          )}
          style={{ transform: 'rotateX(68deg) rotateZ(24deg)' }}
        />
        <div className="absolute inset-16 rounded-full bg-[#DFB95E]/15 blur-xl" />
        <div className="relative z-10 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-[#DFB95E]/65 bg-[#0F2E22]/90 p-3 shadow-[0_12px_40px_rgba(9,28,21,0.75)]">
          <img
            src={CREST_GOLD_DATA_URI}
            alt="Modern Public School Gold Crest"
            className="h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(223,185,94,0.35)]"
          />
        </div>
      </div>

      {/* Compact Motto Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB95E]/35 bg-[#091C15]/70 px-3 py-1 text-[#EED48F]">
          <span className="h-2 w-2 rounded-full bg-[#DFB95E]" />
          Light
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#296B50]/50 bg-[#091C15]/70 px-3 py-1 text-[#8BD2B3]">
          <span className="h-2 w-2 rounded-full bg-[#296B50]" />
          Life
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A8454A]/45 bg-[#091C15]/70 px-3 py-1 text-[#E39EA2]">
          <span className="h-2 w-2 rounded-full bg-[#A8454A]" />
          Love
        </span>
      </div>
    </div>
  )
}

export function LightLifeLoveScene({ className }: LightLifeLoveSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  const [ready3D, setReady3D] = useState(false)
  const [canRender3D, setCanRender3D] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [contextLost, setContextLost] = useState(false)
  const [activePillar, setActivePillar] = useState<'light' | 'life' | 'love' | null>(null)

  const PILLAR_INFO = {
    light: { label: 'Light', sub: 'Knowledge over ignorance', color: '#DFB95E' },
    life: { label: 'Life', sub: 'Wisdom, patience & coexistence', color: '#8BD2B3' },
    love: { label: 'Love', sub: 'Vasudhaiva Kutumbakam', color: '#E6A3A6' },
  } as const

  useEffect(() => {
    const isReduced = prefersReducedMotion()
    setReduced(isReduced)
    const ok = !isReduced && canUseWebGL()
    setCanRender3D(ok)

    // Defer WebGL shader compilation briefly so initial paint & cursor stay instant!
    let timer = 0
    if (ok) {
      timer = window.setTimeout(() => setReady3D(true), 280)
    }

    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return () => clearTimeout(timer)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.05, rootMargin: '80px' }
    )
    observer.observe(el)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  const fallback = <ArmillaryCssFallback reduced={reduced} />

  if (!canRender3D || contextLost || !ready3D) {
    return (
      <div
        ref={containerRef}
        className={cn('relative h-full min-h-[340px] w-full', className)}
      >
        {fallback}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-full min-h-[340px] w-full overflow-hidden rounded-3xl border border-[#C89B3C]/25 bg-[radial-gradient(circle_at_50%_46%,rgba(200,155,60,0.16),rgba(15,46,34,0.68)_54%,rgba(9,28,21,0.92)_100%)] touch-pan-y select-none',
        className
      )}
    >
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y' }}
          frameloop={inView ? 'always' : 'demand'}
          dpr={[1, 1.25]}
          camera={{ position: [0, 0.35, 6.2], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'default',
          }}
          aria-label="Interactive 3D Light, Life, Love Armillary Sanctuary featuring the Modern Public School crest"
        >
          {/* Procedural local environment map (lightweight resolution=32, frames=1) */}
          <Environment resolution={32} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.4}
              color="#EED48F"
              position={[0, 4, 3]}
              scale={6}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#FAF7F2"
              position={[5, 2, 4]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[5, 5, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#296B50"
              position={[-5, -1, 2]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="circle"
              intensity={1.5}
              color="#A8454A"
              position={[0, -4, -3]}
              scale={5}
            />
          </Environment>

          <ambientLight intensity={0.42} color="#FAF7F2" />
          <hemisphereLight args={['#FDFBF7', '#0F2E22', 0.65]} />
          <directionalLight
            position={[5, 6, 5]}
            intensity={1.85}
            color="#FFF2CC"
          />
          <pointLight
            position={[-4, 1.5, 3]}
            intensity={1.4}
            distance={12}
            color="#4BA47F"
          />
          <pointLight
            position={[3.5, -2.5, 2.5]}
            intensity={1.25}
            distance={11}
            color="#C95E63"
          />
          <pointLight
            position={[0, 0, 1.6]}
            intensity={0.9}
            distance={4.5}
            color="#EED48F"
          />

          <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.22}>
            <ArmillarySculpture activePillar={activePillar} />
          </Float>
          <DreiSparkles
            count={26}
            scale={[5.2, 5.2, 4.2]}
            size={1.6}
            speed={0.2}
            color={activePillar ? PILLAR_INFO[activePillar].color : '#EED48F'}
            opacity={0.5}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={inView}
            autoRotateSpeed={0.55}
            enableDamping
            dampingFactor={0.06}
            minPolarAngle={Math.PI * 0.25}
            maxPolarAngle={Math.PI * 0.78}
          />

          <TouchActionAndContextGuard
            onContextLost={() => setContextLost(true)}
          />
        </Canvas>
      </SceneErrorBoundary>

      {/* Interactive Light · Life · Love selector pills */}
      <div className="pointer-events-auto absolute inset-x-0 bottom-3 flex flex-col items-center gap-1.5 px-3">
        {activePillar && (
          <div className="rounded-full border border-[#DFB95E]/30 bg-[#091C15]/88 px-3 py-1 text-[10.5px] font-medium text-[#FAF7F2]/90 backdrop-blur-md">
            <span className="font-bold" style={{ color: PILLAR_INFO[activePillar].color }}>
              {PILLAR_INFO[activePillar].label}:
            </span>{' '}
            {PILLAR_INFO[activePillar].sub}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {(['light', 'life', 'love'] as const).map((key) => {
            const active = activePillar === key
            const dot = key === 'light' ? '#DFB95E' : key === 'life' ? '#296B50' : '#A8454A'
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActivePillar((prev) => (prev === key ? null : key))}
                aria-pressed={active}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition cursor-pointer',
                  active
                    ? 'border-[#DFB95E] bg-[#0F2E22] text-[#FAF7F2] scale-105 shadow-md'
                    : 'border-[#DFB95E]/25 bg-[#091C15]/75 text-[#FAF7F2]/80 hover:border-[#DFB95E]/60'
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: dot }} />
                {PILLAR_INFO[key].label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default LightLifeLoveScene
