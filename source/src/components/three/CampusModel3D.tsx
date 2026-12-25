import React, { Component, type ComponentRef, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, Sparkles as DreiSparkles } from '@react-three/drei'
import { createCampusTextures, type CampusTextureSet } from '../../lib/campusTextures'
import {
  ArrowRight,
  Building2,
  Compass,
  RotateCcw,
  Pause,
  Play,
  Sparkles,
  Sun,
  Sunset,
} from 'lucide-react'
import * as THREE from 'three'
import { canUseWebGL, cn, prefersReducedMotion } from '../../lib/utils'

export interface CampusModel3DProps {
  onNavigate?: (to: string) => void
  className?: string
}

interface CampusZone {
  id: string
  num: number
  label: string
  shortLabel: string
  stat: string
  description: string
  to: string
  cta: string
  pinPosition: [number, number, number]
  groundCenter: [number, number, number]
  ringRadius: number
  target: [number, number, number]
  cameraPos: [number, number, number]
  accent: string
}

const DEFAULT_CAMERA: [number, number, number] = [11.2, 8.6, 15.2]
const DEFAULT_TARGET: [number, number, number] = [0, 1.0, 0.2]

const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'main-block',
    num: 1,
    label: 'Main Academic Block',
    shortLabel: '81 Classrooms',
    stat: '3 Floors · 81 Classrooms · 5,792.39 sq. mtr.',
    description:
      'Sunlit, well-ventilated 3-floor sandstone academic block housing 81 spacious classrooms (38.46 sq. mtrs. each) designed for focused CBSE learning.',
    to: '/school-building',
    cta: 'Explore Building & Premises',
    pinPosition: [-3.2, 4.4, -1.55],
    groundCenter: [-2.8, 0.1, -1.75],
    ringRadius: 2.35,
    target: [-2.1, 1.8, -1.6],
    cameraPos: [-7.4, 6.4, 10.2],
    accent: '#DFB95E',
  },
  {
    id: 'admin',
    num: 2,
    label: 'Administrative Block',
    shortLabel: 'Admin Block',
    stat: 'Central Portico · 8:30 AM – 3:00 PM',
    description:
      'Iconic maroon-banded portico leading to the Main Reception, Principal’s Office (Mr. Yogesh Kaushik), Director’s Suite, and Accounts & Admissions Desk.',
    to: '/administrative-block',
    cta: 'View Admin Block',
    pinPosition: [0, 4.7, -0.35],
    groundCenter: [0, 0.1, -0.2],
    ringRadius: 1.65,
    target: [0, 1.85, -0.4],
    cameraPos: [0.4, 5.2, 10.8],
    accent: '#A8454A',
  },
  {
    id: 'pre-primary',
    num: 3,
    label: 'Pre-Primary AC Wing',
    shortLabel: 'Pre-Primary AC',
    stat: 'Air-Conditioned Annex · Pre-Nursery to UKG',
    description:
      'Dedicated, cheerful air-conditioned wing with illustrated walls, tactile activity corners, and colourful canopies nurturing tiny tots with care.',
    to: '/pre-primary-wing',
    cta: 'Visit Pre-Primary Wing',
    pinPosition: [-5.55, 3.0, 1.05],
    groundCenter: [-5.45, 0.1, 1.05],
    ringRadius: 1.95,
    target: [-5.3, 1.15, 0.9],
    cameraPos: [-11.8, 5.2, 8.2],
    accent: '#E07A2E',
  },
  {
    id: 'labs',
    num: 4,
    label: '3 Computer Labs',
    shortLabel: '3 Computer Labs',
    stat: '3 Labs · 69.67 sq. mtr. · Broadband LAN',
    description:
      'Three modern networked computer laboratories equipped with LCD workstations, printers, and supervised broadband internet starting from Class I.',
    to: '/labs-and-library',
    cta: 'Tour Labs & Library',
    pinPosition: [4.55, 4.85, -1.35],
    groundCenter: [4.0, 0.1, -1.75],
    ringRadius: 1.95,
    target: [3.8, 1.85, -1.6],
    cameraPos: [10.4, 6.4, 9.4],
    accent: '#3E9A6F',
  },
  {
    id: 'library',
    num: 5,
    label: 'Library & Science Labs',
    shortLabel: 'Library & Labs',
    stat: 'Library 91.97 sq. mtr. · Sci. Lab 61.45 sq. mtr.',
    description:
      'Central Library packed with encyclopedias, dailies, and fiction alongside the Composite Science Lab, Maths Lab (38.46 sq. mtr.), and Geography Lab.',
    to: '/labs-and-library',
    cta: 'Inspect Academic Labs',
    pinPosition: [2.15, 4.35, -3.15],
    groundCenter: [2.1, 0.1, -2.5],
    ringRadius: 1.7,
    target: [2.0, 2.0, -2.2],
    cameraPos: [6.8, 7.9, -10.8],
    accent: '#C89B3C',
  },
  {
    id: 'sports',
    num: 6,
    label: 'Assembly Stage & Courts',
    shortLabel: 'Playground & Stage',
    stat: 'Open-Air Stage · 10 Sports Disciplines',
    description:
      'Expansive courtyard featuring the open-air assembly stage, tricolour flagpole, multi-sport courts, and coaching in Cricket, Basketball, Badminton, Volleyball & Skating.',
    to: '/games-and-sports',
    cta: 'Explore Games & Sports',
    pinPosition: [4.15, 2.1, 1.9],
    groundCenter: [4.15, 0.1, 1.85],
    ringRadius: 2.35,
    target: [3.2, 0.5, 2.0],
    cameraPos: [9.8, 6.2, 10.6],
    accent: '#46B380',
  },
  {
    id: 'park',
    num: 7,
    label: 'Children’s Park & Gate',
    shortLabel: 'Children’s Park',
    stat: 'Enclosed Play Zone · Guarded Main Gate',
    description:
      'Safe maroon-railed garden playground with yellow/red slides, climber canopy, and swings beside the lush landscaped lawns and staffed wrought-iron gate.',
    to: '/school-building',
    cta: 'See Campus Life',
    pinPosition: [-4.65, 2.15, 3.45],
    groundCenter: [-4.65, 0.1, 3.45],
    ringRadius: 1.85,
    target: [-3.9, 0.6, 3.0],
    cameraPos: [-9.2, 5.4, 11.2],
    accent: '#EED48F',
  },
]

interface ErrorBoundaryState {
  hasError: boolean
}

class CampusErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function StylizedTree({
  position,
  scale = 1,
  variant = 'round',
}: {
  position: [number, number, number]
  scale?: number
  variant?: 'round' | 'pine'
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.09, 0.68, 8]} />
        <meshStandardMaterial color="#5A3F2B" roughness={0.92} />
      </mesh>
      {variant === 'pine' ? (
        <>
          <mesh position={[0, 0.85, 0]} castShadow>
            <coneGeometry args={[0.46, 0.82, 8]} />
            <meshStandardMaterial color="#1E4D32" roughness={0.86} />
          </mesh>
          <mesh position={[0, 1.3, 0]} castShadow>
            <coneGeometry args={[0.35, 0.66, 8]} />
            <meshStandardMaterial color="#2D6A46" roughness={0.86} />
          </mesh>
        </>
      ) : (
        <>
          <mesh position={[0, 0.92, 0]} castShadow>
            <icosahedronGeometry args={[0.44, 0]} />
            <meshStandardMaterial color="#265E3D" roughness={0.84} />
          </mesh>
          <mesh position={[0.2, 1.05, 0.14]} castShadow>
            <icosahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial color="#367C52" roughness={0.84} />
          </mesh>
          <mesh position={[-0.22, 0.88, -0.1]} castShadow>
            <icosahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#1D4B30" roughness={0.86} />
          </mesh>
        </>
      )}
    </group>
  )
}

function WindowGrid({
  xPositions,
  yPositions,
  z,
  rotY = 0,
  width = 0.62,
  height = 0.54,
  goldenHour = false,
}: {
  xPositions: number[]
  yPositions: number[]
  z: number
  rotY?: number
  width?: number
  height?: number
  goldenHour?: boolean
}) {
  return (
    <group rotation={[0, rotY, 0]}>
      {xPositions.map((x, xi) =>
        yPositions.map((y, yi) => {
          const lit = goldenHour && (xi + yi) % 3 !== 0
          return (
            <group key={`${xi}-${yi}`} position={[x, y, z]}>
              <mesh>
                <boxGeometry args={[width + 0.14, height + 0.12, 0.08]} />
                <meshStandardMaterial color="#F7F1E4" roughness={0.62} />
              </mesh>
              <mesh position={[0, 0, 0.03]}>
                <boxGeometry args={[width, height, 0.05]} />
                <meshStandardMaterial
                  color={lit ? '#FFD580' : '#26333D'}
                  emissive={lit ? '#F5A623' : '#000000'}
                  emissiveIntensity={lit ? 0.85 : 0}
                  metalness={lit ? 0.15 : 0.58}
                  roughness={lit ? 0.35 : 0.22}
                />
              </mesh>
              <mesh position={[0, 0, 0.056]}>
                <boxGeometry args={[0.03, height, 0.02]} />
                <meshStandardMaterial color="#EFE7D8" roughness={0.6} />
              </mesh>
            </group>
          )
        })
      )}
    </group>
  )
}

function FlagPole({ position }: { position: [number, number, number] }) {
  const flagRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!flagRef.current) return
    const t = state.clock.getElapsedTime()
    flagRef.current.rotation.y = Math.sin(t * 1.9) * 0.16 + 0.35
    flagRef.current.rotation.z = Math.sin(t * 2.6) * 0.03
  })

  return (
    <group position={position}>
      {/* Stepped stone plinth */}
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.38, 0.46, 0.16, 16]} />
        <meshStandardMaterial color="#DED4C3" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.3, 0.1, 16]} />
        <meshStandardMaterial color="#C89B3C" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Metallic mast */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.045, 3.2, 12]} />
        <meshStandardMaterial color="#E6DFD2" metalness={0.82} roughness={0.24} />
      </mesh>
      {/* Golden finial */}
      <mesh position={[0, 3.48, 0]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial color="#DFB95E" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Gently waving tricolour-inspired banner */}
      <group ref={flagRef} position={[0.02, 3.05, 0]}>
        <mesh position={[0.34, 0.13, 0]} castShadow>
          <boxGeometry args={[0.68, 0.13, 0.02]} />
          <meshStandardMaterial color="#E07A2E" roughness={0.75} />
        </mesh>
        <mesh position={[0.34, 0, 0]} castShadow>
          <boxGeometry args={[0.68, 0.13, 0.02]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.75} />
        </mesh>
        <mesh position={[0.17, 0, 0.012]}>
          <cylinderGeometry args={[0.042, 0.042, 0.015, 12]} />
          <meshStandardMaterial color="#1F3E7A" roughness={0.5} />
        </mesh>
        <mesh position={[0.34, -0.13, 0]} castShadow>
          <boxGeometry args={[0.68, 0.13, 0.02]} />
          <meshStandardMaterial color="#2B7A4B" roughness={0.75} />
        </mesh>
      </group>
    </group>
  )
}

function SchoolBus({ position, rotY = 0 }: { position: [number, number, number]; rotY?: number }) {
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Main yellow body */}
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.52, 0.56]} />
        <meshStandardMaterial color="#E6AE24" roughness={0.36} metalness={0.18} />
      </mesh>
      {/* Signature maroon safety stripe */}
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[1.57, 0.08, 0.58]} />
        <meshStandardMaterial color="#6E2328" roughness={0.5} />
      </mesh>
      {/* Slightly rounded cream roof */}
      <mesh position={[0, 0.64, 0]} castShadow>
        <boxGeometry args={[1.48, 0.06, 0.52]} />
        <meshStandardMaterial color="#F7F1E4" roughness={0.45} />
      </mesh>
      {/* Tinted windshield & passenger side windows */}
      <mesh position={[0.78, 0.44, 0]}>
        <boxGeometry args={[0.02, 0.24, 0.48]} />
        <meshStandardMaterial color="#1D2B35" metalness={0.75} roughness={0.12} />
      </mesh>
      {[-0.45, -0.05, 0.35].map((wx) => (
        <group key={wx}>
          <mesh position={[wx, 0.45, 0.285]}>
            <boxGeometry args={[0.28, 0.17, 0.02]} />
            <meshStandardMaterial color="#1D2B35" metalness={0.75} roughness={0.14} />
          </mesh>
          <mesh position={[wx, 0.45, -0.285]}>
            <boxGeometry args={[0.28, 0.17, 0.02]} />
            <meshStandardMaterial color="#1D2B35" metalness={0.75} roughness={0.14} />
          </mesh>
        </group>
      ))}
      {/* Headlights */}
      {[-0.17, 0.17].map((lz) => (
        <mesh key={lz} position={[0.78, 0.21, lz]}>
          <boxGeometry args={[0.02, 0.06, 0.09]} />
          <meshStandardMaterial color="#FFF4CC" emissive="#FFE38A" emissiveIntensity={0.6} />
        </mesh>
      ))}
      {/* Four rubber tyres with brass rims */}
      {[
        [-0.48, 0.12, 0.29],
        [0.48, 0.12, 0.29],
        [-0.48, 0.12, -0.29],
        [0.48, 0.12, -0.29],
      ].map(([wx, wy, wz], i) => (
        <mesh key={i} position={[wx, wy, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.07, 14]} />
          <meshStandardMaterial color="#1F2224" roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function PottedPalm({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.11, 0.24, 10]} />
        <meshStandardMaterial color="#9E4B3B" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.34, 0]} castShadow>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#2C6E47" roughness={0.8} />
      </mesh>
    </group>
  )
}

function CampusArchitecture({
  goldenHour = false,
  textures,
}: {
  goldenHour?: boolean
  textures: CampusTextureSet
}) {
  const leftBayXs = [-4.95, -3.75, -2.55, -1.5]
  const rightBayXs = [1.5, 2.55, 3.65, 4.75]
  const floorYs = [0.85, 1.9, 2.95]

  return (
    <group>
      {/* Stepped architectural plinth base */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[16.8, 0.44, 11.4]} />
        <meshStandardMaterial color="#D5C8B2" roughness={0.82} />
      </mesh>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[16.1, 0.12, 10.7]} />
        <meshStandardMaterial color="#244D36" roughness={0.92} />
      </mesh>

      {/* Sunlit mowed emerald lawn pad (procedural grass texture) */}
      <mesh position={[0, 0.045, 0.4]} receiveShadow>
        <boxGeometry args={[15.1, 0.03, 9.6]} />
        <meshStandardMaterial
          map={textures.grassMap ?? undefined}
          color={textures.grassMap ? '#FFFFFF' : '#2F6044'}
          roughness={0.92}
        />
      </mesh>

      {/* Paved central courtyard & walkway (procedural interlocking paver texture) */}
      <mesh position={[0, 0.068, 2.2]} receiveShadow>
        <boxGeometry args={[7.4, 0.03, 5.1]} />
        <meshStandardMaterial
          map={textures.paverMap ?? undefined}
          color={textures.paverMap ? '#FFFFFF' : '#DED4C3'}
          roughness={0.86}
        />
      </mesh>
      {/* Terracotta entrance spine walkway */}
      <mesh position={[0, 0.078, 3.1]} receiveShadow>
        <boxGeometry args={[2.1, 0.026, 4.6]} />
        <meshStandardMaterial color="#A85B48" roughness={0.85} />
      </mesh>

      {/* Perimeter Maroon Boundary Wall */}
      <mesh position={[-4.55, 0.36, 4.75]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.72, 0.24]} />
        <meshStandardMaterial color="#6E2328" roughness={0.78} />
      </mesh>
      <mesh position={[4.55, 0.36, 4.75]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.72, 0.24]} />
        <meshStandardMaterial color="#6E2328" roughness={0.78} />
      </mesh>
      {/* Cream wall coping trims */}
      <mesh position={[-4.55, 0.74, 4.75]}>
        <boxGeometry args={[6.46, 0.08, 0.32]} />
        <meshStandardMaterial color="#EFE7D8" roughness={0.72} />
      </mesh>
      <mesh position={[4.55, 0.74, 4.75]}>
        <boxGeometry args={[6.46, 0.08, 0.32]} />
        <meshStandardMaterial color="#EFE7D8" roughness={0.72} />
      </mesh>

      {/* Gate pillars + wrought-iron gate */}
      {[-1.35, 1.35].map((x) => (
        <group key={x} position={[x, 0, 4.75]}>
          <mesh position={[0, 0.56, 0]} castShadow>
            <boxGeometry args={[0.42, 1.12, 0.42]} />
            <meshStandardMaterial color="#6E2328" roughness={0.75} />
          </mesh>
          <mesh position={[0, 1.18, 0]}>
            <boxGeometry args={[0.5, 0.1, 0.5]} />
            <meshStandardMaterial color="#DFB95E" metalness={0.72} roughness={0.28} />
          </mesh>
        </group>
      ))}
      {/* Gate vertical iron bars */}
      {[-0.95, -0.68, -0.41, -0.14, 0.14, 0.41, 0.68, 0.95].map((x) => (
        <mesh key={x} position={[x, 0.48, 4.75]}>
          <boxGeometry args={[0.045, 0.86, 0.045]} />
          <meshStandardMaterial color="#2C2F33" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 0.88, 4.75]}>
        <boxGeometry args={[2.3, 0.06, 0.06]} />
        <meshStandardMaterial color="#2C2F33" metalness={0.75} roughness={0.35} />
      </mesh>

      {/* Guard Booth with striped cream/maroon canopy left of gate */}
      <group position={[-2.2, 0, 4.35]}>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.96, 0.82]} />
          <meshStandardMaterial color="#7B282D" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.62, 0.42]}>
          <boxGeometry args={[0.48, 0.34, 0.04]} />
          <meshStandardMaterial color="#30404D" metalness={0.5} roughness={0.25} />
        </mesh>
        <mesh position={[0.05, 1.04, 0.14]} rotation={[0.18, 0, 0]} castShadow>
          <boxGeometry args={[1.38, 0.1, 1.06]} />
          <meshStandardMaterial color="#EDE3CF" roughness={0.65} />
        </mesh>
        {[-0.45, -0.15, 0.15, 0.45].map((sx) => (
          <mesh key={sx} position={[sx + 0.05, 1.09, 0.14]} rotation={[0.18, 0, 0]}>
            <boxGeometry args={[0.13, 0.02, 1.07]} />
            <meshStandardMaterial color="#6E2328" roughness={0.7} />
          </mesh>
        ))}
      </group>

      {/* ================= MAIN 3-FLOOR ACADEMIC BLOCK ================= */}
      <group position={[0, 0, -1.75]}>
        {/* Main sandstone body (procedural ashlar stucco + bump map) */}
        <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[11.8, 3.7, 2.7]} />
          <meshStandardMaterial
            map={textures.stuccoMap ?? undefined}
            bumpMap={textures.stuccoBump ?? undefined}
            bumpScale={0.035}
            color={textures.stuccoMap ? '#FFFFFF' : '#EFE7D8'}
            roughness={0.82}
          />
        </mesh>

        {/* Ground-floor plinth band */}
        <mesh position={[0, 0.24, 0.02]} receiveShadow>
          <boxGeometry args={[11.96, 0.48, 2.78]} />
          <meshStandardMaterial color="#CFC3AE" roughness={0.82} />
        </mesh>

        {/* Floor cornice bands */}
        {[1.38, 2.43, 3.5].map((y) => (
          <mesh key={y} position={[0, y, 1.37]}>
            <boxGeometry args={[11.92, 0.09, 0.12]} />
            <meshStandardMaterial color="#E0D5C0" roughness={0.72} />
          </mesh>
        ))}

        {/* Vertical pilaster ribs along front bays */}
        {[-5.55, -4.35, -3.15, -2.02, 2.02, 3.1, 4.2, 5.45].map((x) => (
          <mesh key={x} position={[x, 1.88, 1.39]} castShadow>
            <boxGeometry args={[0.18, 3.55, 0.16]} />
            <meshStandardMaterial color="#F7F1E4" roughness={0.68} />
          </mesh>
        ))}

        {/* Front Recessed Window Rows */}
        <WindowGrid xPositions={leftBayXs} yPositions={floorYs} z={1.36} goldenHour={goldenHour} />
        <WindowGrid xPositions={rightBayXs} yPositions={floorYs} z={1.36} goldenHour={goldenHour} />

        {/* Rear Facade Windows so 360° orbit feels finished */}
        <WindowGrid
          xPositions={[-4.5, -2.7, -0.9, 0.9, 2.7, 4.5]}
          yPositions={[1.25, 2.35, 3.15]}
          z={1.36}
          rotY={Math.PI}
          width={0.6}
          height={0.44}
          goldenHour={goldenHour}
        />

        {/* Iconic Right Wing Dark Espresso / Maroon Vertical Fins (matching hero-campus.jpg) */}
        {[3.22, 4.28].map((x) => (
          <mesh key={x} position={[x, 1.75, 1.56]} castShadow>
            <boxGeometry args={[0.28, 2.85, 0.34]} />
            <meshStandardMaterial color="#4E2623" roughness={0.66} />
          </mesh>
        ))}
        {/* Elevated dark louver roof screen on right wing with architectural horizontal slats */}
        <group position={[4.15, 4.12, 0.55]}>
          <mesh castShadow>
            <boxGeometry args={[3.15, 0.68, 1.4]} />
            <meshStandardMaterial color="#3A383E" roughness={0.62} metalness={0.28} />
          </mesh>
          {[-0.22, -0.07, 0.08, 0.23].map((ly) => (
            <mesh key={ly} position={[0, ly, 0.72]}>
              <boxGeometry args={[3.05, 0.04, 0.04]} />
              <meshStandardMaterial color="#58565E" metalness={0.45} roughness={0.35} />
            </mesh>
          ))}
        </group>

        {/* Left wing subtle steel roof canopy overhang */}
        <mesh position={[-3.35, 3.84, 1.2]} rotation={[0.12, 0, 0]} castShadow>
          <boxGeometry args={[4.85, 0.08, 0.86]} />
          <meshStandardMaterial color="#3E4959" metalness={0.45} roughness={0.45} />
        </mesh>

        {/* Rooftop parapet & terrace */}
        <mesh position={[0, 3.74, 0]} receiveShadow>
          <boxGeometry args={[11.4, 0.08, 2.32]} />
          <meshStandardMaterial color="#DDD2BE" roughness={0.86} />
        </mesh>
        {/* Skylight / AC rooftop units */}
        {[-4.2, -2.2, 1.4].map((x) => (
          <mesh key={x} position={[x, 3.92, -0.35]} castShadow>
            <boxGeometry args={[0.85, 0.32, 0.6]} />
            <meshStandardMaterial color="#B5BCB9" metalness={0.4} roughness={0.45} />
          </mesh>
        ))}

        {/* ======== CENTRAL PROJECTING GABLE PORTICO (Admin Entrance) ======== */}
        <group position={[0, 0, 1.2]}>
          <mesh position={[0, 1.9, 0.25]} castShadow receiveShadow>
            <boxGeometry args={[2.32, 3.8, 0.95]} />
            <meshStandardMaterial color="#F2E7D3" roughness={0.72} />
          </mesh>

          {/* Iconic Maroon Signboard Band with REAL painted school lettering */}
          <mesh position={[0, 1.56, 0.78]} castShadow>
            <boxGeometry args={[2.46, 0.54, 0.14]} />
            <meshStandardMaterial color="#6E2328" roughness={0.62} />
          </mesh>
          {textures.signboardMap && (
            <mesh position={[0, 1.56, 0.855]}>
              <planeGeometry args={[2.42, 0.5]} />
              <meshStandardMaterial map={textures.signboardMap} roughness={0.48} metalness={0.12} />
            </mesh>
          )}
          {/* Antique gold hairline trim on signboard */}
          <mesh position={[0, 1.84, 0.85]}>
            <boxGeometry args={[2.48, 0.045, 0.04]} />
            <meshStandardMaterial color="#DFB95E" metalness={0.82} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.29, 0.85]}>
            <boxGeometry args={[2.48, 0.045, 0.04]} />
            <meshStandardMaterial color="#DFB95E" metalness={0.82} roughness={0.25} />
          </mesh>

          {/* Entrance glass double doors with brass handles & maroon lintel */}
          <mesh position={[0, 0.54, 0.72]}>
            <boxGeometry args={[1.45, 0.98, 0.08]} />
            <meshStandardMaterial color="#1F2E37" metalness={0.76} roughness={0.12} />
          </mesh>
          <mesh position={[0, 0.54, 0.765]}>
            <boxGeometry args={[0.04, 0.96, 0.02]} />
            <meshStandardMaterial color="#DFB95E" metalness={0.85} roughness={0.22} />
          </mesh>
          {[-0.1, 0.1].map((hx) => (
            <mesh key={hx} position={[hx, 0.48, 0.775]}>
              <boxGeometry args={[0.025, 0.22, 0.025]} />
              <meshStandardMaterial color="#DFB95E" metalness={0.92} roughness={0.16} />
            </mesh>
          ))}
          <PottedPalm position={[-0.95, 0.06, 0.95]} />
          <PottedPalm position={[0.95, 0.06, 0.95]} />
          <mesh position={[0, 1.06, 0.78]}>
            <boxGeometry args={[1.76, 0.14, 0.22]} />
            <meshStandardMaterial color="#55181C" roughness={0.65} />
          </mesh>

          {/* Portico Floor 2 & 3 central windows */}
          <WindowGrid xPositions={[0]} yPositions={[2.24, 3.16]} z={0.73} width={0.72} height={0.54} goldenHour={goldenHour} />

          {/* Triangular classical pediment roof */}
          <mesh position={[0, 4.18, 0.26]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[1.72, 0.88, 4]} />
            <meshStandardMaterial color="#D9C8B0" roughness={0.72} />
          </mesh>
          {/* Front gable fascia border */}
          <mesh position={[0, 3.82, 0.75]}>
            <boxGeometry args={[2.56, 0.14, 0.18]} />
            <meshStandardMaterial color="#E6D8C0" roughness={0.68} />
          </mesh>
        </group>

        {/* Ground AC outdoor units beside portico */}
        {[-1.78, -1.35].map((x) => (
          <mesh key={x} position={[x, 0.98, 1.48]}>
            <boxGeometry args={[0.34, 0.26, 0.22]} />
            <meshStandardMaterial color="#D8DDD8" roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* ================= LEFT WING: PRE-PRIMARY AC ANNEX ================= */}
      <group position={[-5.45, 0, 1.05]}>
        <mesh position={[0, 1.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.9, 2.16, 2.35]} />
          <meshStandardMaterial color="#F7EFE0" roughness={0.76} />
        </mesh>
        {/* Warm cheerful terracotta roofline trim */}
        <mesh position={[0, 2.22, 0]} castShadow>
          <boxGeometry args={[3.1, 0.16, 2.52]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Playful colorful AC awning canopies */}
        {[-0.85, 0, 0.85].map((x, idx) => (
          <mesh key={x} position={[x, 1.14, 1.32]} rotation={[0.28, 0, 0]} castShadow>
            <boxGeometry args={[0.78, 0.06, 0.5]} />
            <meshStandardMaterial
              color={idx === 0 ? '#6E2328' : idx === 1 ? '#DFB95E' : '#296B50'}
              roughness={0.55}
            />
          </mesh>
        ))}
        {/* Annex windows */}
        <WindowGrid
          xPositions={[-0.85, 0, 0.85]}
          yPositions={[0.72, 1.66]}
          z={1.19}
          width={0.5}
          height={0.44}
          goldenHour={goldenHour}
        />
        {/* Connecting covered breezeway to Main Block */}
        <mesh position={[1.15, 0.92, -1.0]} castShadow>
          <boxGeometry args={[1.0, 0.1, 1.1]} />
          <meshStandardMaterial color="#DFB95E" roughness={0.55} />
        </mesh>
      </group>

      {/* ================= OPEN-AIR ASSEMBLY STAGE ================= */}
      <group position={[-1.95, 0, 1.85]}>
        <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.5, 0.32, 1.45]} />
          <meshStandardMaterial color="#E6DDD0" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.08, 0.84]} receiveShadow>
          <boxGeometry args={[1.55, 0.16, 0.32]} />
          <meshStandardMaterial color="#CFC5B4" roughness={0.82} />
        </mesh>
        {/* Stage maroon backdrop arch wall */}
        <mesh position={[0, 0.85, -0.58]} castShadow>
          <boxGeometry args={[2.2, 1.12, 0.16]} />
          <meshStandardMaterial color="#6E2328" roughness={0.72} />
        </mesh>
        <mesh position={[0, 1.44, -0.58]}>
          <boxGeometry args={[2.32, 0.08, 0.24]} />
          <meshStandardMaterial color="#DFB95E" metalness={0.7} roughness={0.28} />
        </mesh>
      </group>

      {/* Indian Tricolour-Inspired Flagpole near Assembly Stage */}
      <FlagPole position={[-0.25, 0.08, 2.05]} />

      {/* ================= MULTI-SPORT COURTYARD ================= */}
      <group position={[4.15, 0.08, 1.85]}>
        {/* Terracotta & emerald sports court deck */}
        <mesh receiveShadow>
          <boxGeometry args={[4.4, 0.04, 3.0]} />
          <meshStandardMaterial color="#9E4B3B" roughness={0.86} />
        </mesh>
        {/* Inner playing surface */}
        <mesh position={[0, 0.025, 0]}>
          <boxGeometry args={[3.9, 0.01, 2.5]} />
          <meshStandardMaterial color="#2A5E46" roughness={0.88} />
        </mesh>
        {/* Crisp white court markings */}
        <mesh position={[0, 0.032, 0]}>
          <boxGeometry args={[0.05, 0.008, 2.52]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.032, 1.24]}>
          <boxGeometry args={[3.92, 0.008, 0.05]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.032, -1.24]}>
          <boxGeometry args={[3.92, 0.008, 0.05]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.6} />
        </mesh>
        <mesh position={[1.94, 0.032, 0]}>
          <boxGeometry args={[0.05, 0.008, 2.52]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.6} />
        </mesh>
        <mesh position={[-1.94, 0.032, 0]}>
          <boxGeometry args={[0.05, 0.008, 2.52]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.033, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, 0.43, 28]} />
          <meshStandardMaterial color="#FAF7F2" side={THREE.DoubleSide} />
        </mesh>

        {/* Basketball hoops at both ends */}
        {[-2.04, 2.04].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.72, 0]} castShadow>
              <cylinderGeometry args={[0.035, 0.045, 1.44, 8]} />
              <meshStandardMaterial color="#303840" metalness={0.65} roughness={0.35} />
            </mesh>
            <mesh position={[x > 0 ? -0.1 : 0.1, 1.32, 0]}>
              <boxGeometry args={[0.06, 0.42, 0.56]} />
              <meshStandardMaterial color="#FAF7F2" roughness={0.45} />
            </mesh>
            <mesh position={[x > 0 ? -0.22 : 0.22, 1.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.12, 0.018, 8, 18]} />
              <meshStandardMaterial color="#E07A2E" metalness={0.5} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= CHILDREN'S PARK (matching campus-premises-wide.jpg) ================= */}
      <group position={[-4.65, 0.08, 3.45]}>
        {/* Soft terracotta tiled play mat */}
        <mesh receiveShadow>
          <boxGeometry args={[3.2, 0.04, 1.9]} />
          <meshStandardMaterial color="#C89378" roughness={0.9} />
        </mesh>
        {/* Low maroon railing borders */}
        <mesh position={[0, 0.22, 0.92]}>
          <boxGeometry args={[3.2, 0.06, 0.06]} />
          <meshStandardMaterial color="#6E2328" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.22, -0.92]}>
          <boxGeometry args={[3.2, 0.06, 0.06]} />
          <meshStandardMaterial color="#6E2328" roughness={0.75} />
        </mesh>
        {[-1.55, -0.5, 0.5, 1.55].map((x) => (
          <mesh key={x} position={[x, 0.22, 0.92]}>
            <cylinderGeometry args={[0.04, 0.04, 0.44, 8]} />
            <meshStandardMaterial color="#DFB95E" roughness={0.45} />
          </mesh>
        ))}

        {/* Climber tower with blue dome canopy */}
        <group position={[0.45, 0, -0.15]}>
          <mesh position={[0, 0.52, 0]} castShadow>
            <boxGeometry args={[0.62, 0.08, 0.62]} />
            <meshStandardMaterial color="#296B50" roughness={0.65} />
          </mesh>
          {[
            [-0.26, -0.26],
            [0.26, -0.26],
            [-0.26, 0.26],
            [0.26, 0.26],
          ].map(([px, pz], i) => (
            <mesh key={i} position={[px, 0.54, pz]} castShadow>
              <cylinderGeometry args={[0.03, 0.03, 1.08, 8]} />
              <meshStandardMaterial color="#2E6CA4" roughness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 1.08, 0]} castShadow>
            <coneGeometry args={[0.52, 0.34, 8]} />
            <meshStandardMaterial color="#2E6CA4" roughness={0.52} />
          </mesh>
          {/* Yellow & Red twin slides */}
          <mesh position={[-0.64, 0.3, 0.08]} rotation={[0, 0, 0.62]} castShadow>
            <boxGeometry args={[0.92, 0.07, 0.28]} />
            <meshStandardMaterial color="#E6B830" roughness={0.4} />
          </mesh>
          <mesh position={[-0.62, 0.3, -0.24]} rotation={[0, 0, 0.62]} castShadow>
            <boxGeometry args={[0.88, 0.07, 0.24]} />
            <meshStandardMaterial color="#C93B3B" roughness={0.4} />
          </mesh>
        </group>

        {/* Swing A-frame */}
        <group position={[-1.02, 0, 0.1]}>
          <mesh position={[0, 0.72, 0]} castShadow>
            <boxGeometry args={[0.9, 0.05, 0.05]} />
            <meshStandardMaterial color="#42494D" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[-0.42, 0.36, 0.22]} rotation={[-0.3, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.78, 8]} />
            <meshStandardMaterial color="#42494D" roughness={0.5} />
          </mesh>
          <mesh position={[-0.42, 0.36, -0.22]} rotation={[0.3, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.78, 8]} />
            <meshStandardMaterial color="#42494D" roughness={0.5} />
          </mesh>
          <mesh position={[0.42, 0.36, 0.22]} rotation={[-0.3, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.78, 8]} />
            <meshStandardMaterial color="#42494D" roughness={0.5} />
          </mesh>
          <mesh position={[0.42, 0.36, -0.22]} rotation={[0.3, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.78, 8]} />
            <meshStandardMaterial color="#42494D" roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Miniature signature school buses parked at pickup bay */}
      <SchoolBus position={[2.85, 0.08, 4.02]} rotY={Math.PI} />
      <SchoolBus position={[4.85, 0.08, 4.02]} rotY={Math.PI} />

      {/* ================= LUSH CAMPUS TREES & LANDSCAPING ================= */}
      <StylizedTree position={[-6.7, 0.06, 3.6]} scale={1.15} variant="round" />
      <StylizedTree position={[-6.85, 0.06, -0.4]} scale={1.0} variant="pine" />
      <StylizedTree position={[-6.4, 0.06, -3.5]} scale={1.2} variant="round" />
      <StylizedTree position={[6.55, 0.06, 3.4]} scale={1.05} variant="round" />
      <StylizedTree position={[6.7, 0.06, 0.4]} scale={1.12} variant="pine" />
      <StylizedTree position={[6.4, 0.06, -3.2]} scale={1.18} variant="round" />
      <StylizedTree position={[1.95, 0.06, 4.05]} scale={0.78} variant="round" />
      <StylizedTree position={[-2.95, 0.06, -4.1]} scale={1.0} variant="pine" />
      <StylizedTree position={[3.15, 0.06, -4.1]} scale={0.95} variant="round" />
    </group>
  )
}

function ActiveGroundRing({ zone }: { zone: CampusZone }) {
  const ringRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ringRef.current) return
    const t = state.clock.getElapsedTime()
    const s = 1 + Math.sin(t * 2.8) * 0.06
    ringRef.current.scale.setScalar(s)
  })
  return (
    <mesh
      ref={ringRef}
      position={[zone.groundCenter[0], zone.groundCenter[1] + 0.02, zone.groundCenter[2]]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <ringGeometry args={[zone.ringRadius - 0.14, zone.ringRadius, 48]} />
      <meshBasicMaterial color={zone.accent} transparent opacity={0.75} side={THREE.DoubleSide} />
    </mesh>
  )
}

function ZonePin({
  zone,
  active,
  hovered,
  onHover,
  onSelect,
}: {
  zone: CampusZone
  active: boolean
  hovered: boolean
  onHover: (id: string | null) => void
  onSelect: (zone: CampusZone) => void
}) {
  const orbRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!orbRef.current) return
    const t = state.clock.getElapsedTime()
    orbRef.current.rotation.y = t * 1.4
    orbRef.current.position.y = Math.sin(t * 2.2 + zone.num * 0.9) * 0.07
  })

  const showLabel = active || hovered

  return (
    <group position={zone.pinPosition}>
      {/* Slim gold beacon stem */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.68, 8]} />
        <meshStandardMaterial
          color={active ? '#DFB95E' : '#FAF7F2'}
          emissive={active ? '#C89B3C' : '#000000'}
          emissiveIntensity={active ? 0.65 : 0}
        />
      </mesh>
      {/* Floating glowing octahedron beacon */}
      <mesh
        ref={orbRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(zone.id)
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(zone)
        }}
      >
        <octahedronGeometry args={[active ? 0.21 : 0.14, 0]} />
        <meshStandardMaterial
          color={zone.accent}
          emissive={zone.accent}
          emissiveIntensity={active ? 1.0 : hovered ? 0.75 : 0.42}
          metalness={0.65}
          roughness={0.2}
        />
      </mesh>

      {/* Zero-overlap numbered badge pin; full label expands ONLY for active or hovered pin on md+ */}
      <Html
        position={[0, 0.34, 0]}
        center
        zIndexRange={active ? [30, 0] : [18, 0]}
        style={{ pointerEvents: 'auto' }}
      >
        <button
          type="button"
          onMouseEnter={() => onHover(zone.id)}
          onMouseLeave={() => onHover(null)}
          onClick={(e) => {
            e.stopPropagation()
            onSelect(zone)
          }}
          aria-label={`${zone.num}. Focus on ${zone.label}`}
          className={cn(
            'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border shadow-lg transition-all cursor-pointer backdrop-blur-md',
            showLabel
              ? 'border-[#DFB95E] bg-[#0F2E22]/95 text-[#DFB95E] h-7 pl-1 pr-2.5 text-[11px] font-bold scale-105'
              : 'border-[#E4DCCB]/85 bg-[#FDFBF7]/92 text-[#0F2E22] h-6 w-6 justify-center text-[10px] font-bold hover:border-[#C89B3C] hover:bg-[#0F2E22] hover:text-[#DFB95E]'
          )}
        >
          <span
            className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[9.5px] font-extrabold text-[#091C15]"
            style={{ backgroundColor: showLabel ? zone.accent : 'transparent', color: showLabel ? '#091C15' : '#0F2E22' }}
          >
            {zone.num}
          </span>
          {showLabel && <span className="hidden md:inline">{zone.shortLabel}</span>}
        </button>
      </Html>
    </group>
  )
}

function CameraRig({
  goalPos,
  goalTarget,
  autoRotate,
  isTransitioningRef,
  controlsRef,
  onContextLost,
}: {
  goalPos: THREE.Vector3
  goalTarget: THREE.Vector3
  autoRotate: boolean
  isTransitioningRef: React.MutableRefObject<boolean>
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>
  onContextLost: () => void
}) {
  const { camera, gl } = useThree()

  useEffect(() => {
    const dom = gl.domElement
    dom.style.touchAction = 'pan-y'
    const rafId = requestAnimationFrame(() => {
      dom.style.touchAction = 'pan-y'
    })
    const onLost = (e: Event) => {
      e.preventDefault()
      onContextLost()
    }
    dom.addEventListener('webglcontextlost', onLost, false)
    return () => {
      cancelAnimationFrame(rafId)
      dom.removeEventListener('webglcontextlost', onLost, false)
    }
  }, [gl, onContextLost])

  useFrame((_, delta) => {
    if (!isTransitioningRef.current || !controlsRef.current) return
    const alpha = Math.min(1, Math.min(delta, 0.05) * 4.2)
    camera.position.lerp(goalPos, alpha)
    controlsRef.current.target.lerp(goalTarget, alpha)
    controlsRef.current.update()

    if (
      camera.position.distanceTo(goalPos) < 0.08 &&
      controlsRef.current.target.distanceTo(goalTarget) < 0.08
    ) {
      isTransitioningRef.current = false
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      autoRotate={autoRotate}
      autoRotateSpeed={0.45}
      enablePan={false}
      minDistance={7.5}
      maxDistance={23}
      minPolarAngle={0.32}
      maxPolarAngle={Math.PI / 2 - 0.14}
      onStart={() => {
        isTransitioningRef.current = false
      }}
    />
  )
}

function CampusFallback({
  activeZone,
  onSelectZone,
  onGo,
}: {
  activeZone: CampusZone
  onSelectZone: (zone: CampusZone) => void
  onGo: (to: string) => void
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] shadow-[0_18px_50px_rgba(15,46,34,0.1)]">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F2E22]">
        <img
          src="./assets/images/hero-campus.jpg"
          alt="Modern Public School, Sector 37, Faridabad 3-floor campus"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091C15]/85 via-[#091C15]/25 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB95E]/40 bg-[#091C15]/75 px-3 py-1 text-[11px] font-semibold text-[#DFB95E] backdrop-blur-sm">
            <Building2 className="h-3.5 w-3.5" />
            Interactive Campus Overview
          </div>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
            {activeZone.label}
          </h3>
          <p className="mt-1 max-w-xl text-xs sm:text-sm text-[#FAF7F2]/85">
            {activeZone.stat} — {activeZone.description}
          </p>
          <button
            type="button"
            onClick={() => onGo(activeZone.to)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C89B3C] px-4 py-2 text-xs font-bold text-[#091C15] hover:bg-[#DFB95E] transition cursor-pointer"
          >
            {activeZone.cta}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-[#E4DCCB] bg-[#FAF7F2] p-3.5 sm:p-4">
        {CAMPUS_ZONES.map((zone) => {
          const isSelected = zone.id === activeZone.id
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer',
                isSelected
                  ? 'border-[#0F2E22] bg-[#0F2E22] text-[#DFB95E]'
                  : 'border-[#E4DCCB] bg-[#FDFBF7] text-[#33423B] hover:border-[#C89B3C]'
              )}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: zone.accent }}
              />
              {zone.shortLabel}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function CampusModel3D({ onNavigate, className }: CampusModel3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null)
  const isTransitioningRef = useRef(false)
  const goalPosRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA))
  const goalTargetRef = useRef(new THREE.Vector3(...DEFAULT_TARGET))

  const [activeZone, setActiveZone] = useState<CampusZone>(CAMPUS_ZONES[1])
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null)
  const [goldenHour, setGoldenHour] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)
  const [inView, setInView] = useState(false)
  const [hasEnteredView, setHasEnteredView] = useState(false)
  const [canRender3D, setCanRender3D] = useState(false)
  const [contextLost, setContextLost] = useState(false)
  const texturesRef = useRef<CampusTextureSet | null>(null)
  const [textures, setTextures] = useState<CampusTextureSet>({
    stuccoMap: null,
    stuccoBump: null,
    grassMap: null,
    paverMap: null,
    signboardMap: null,
    dispose: () => {},
  })

  useEffect(() => {
    if (!hasEnteredView || !canRender3D) return
    const texSet = createCampusTextures()
    texturesRef.current = texSet
    setTextures(texSet)
    return () => {
      texSet.dispose()
      texturesRef.current = null
    }
  }, [hasEnteredView, canRender3D])

  useEffect(() => {
    setCanRender3D(!prefersReducedMotion() && canUseWebGL())

    const el = wrapperRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true)
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setHasEnteredView(true)
      },
      { threshold: 0.01, rootMargin: '220px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const handleSelectZone = (zone: CampusZone) => {
    setActiveZone(zone)
    setHasInteracted(true)
    setAutoRotate(false)
    goalPosRef.current.set(...zone.cameraPos)
    goalTargetRef.current.set(...zone.target)
    isTransitioningRef.current = true
  }

  const handleResetView = () => {
    setActiveZone(CAMPUS_ZONES[1])
    setHasInteracted(false)
    setAutoRotate(true)
    goalPosRef.current.set(...DEFAULT_CAMERA)
    goalTargetRef.current.set(...DEFAULT_TARGET)
    isTransitioningRef.current = true
  }

  const handleNavigate = (to: string) => {
    if (onNavigate) {
      onNavigate(to)
    } else if (typeof window !== 'undefined') {
      window.location.hash = `#${to}`
    }
  }

  const fallback = (
    <CampusFallback
      activeZone={activeZone}
      onSelectZone={handleSelectZone}
      onGo={handleNavigate}
    />
  )

  if (!canRender3D || contextLost || !hasEnteredView) {
    return (
      <div ref={wrapperRef} className={cn('w-full', className)}>
        {fallback}
      </div>
    )
  }

  return (
    <div
      ref={wrapperRef}
      className={cn(
        'overflow-hidden rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] shadow-[0_20px_60px_rgba(15,46,34,0.12)]',
        className
      )}
    >
      <CampusErrorBoundary fallback={fallback}>
        {/* Interactive 3D Viewport */}
        <div
          className={cn(
            'relative isolate h-[360px] sm:h-[450px] lg:h-[520px] w-full touch-pan-y select-none transition-colors duration-700',
            goldenHour
              ? 'bg-[radial-gradient(circle_at_50%_18%,#7B3F2A_0%,#2A2330_48%,#0F1D19_100%)]'
              : 'bg-[radial-gradient(circle_at_50%_20%,#214C3A_0%,#113024_52%,#091C15_100%)]'
          )}
          onPointerDown={() => {
            if (!hasInteracted) {
              setHasInteracted(true)
              setAutoRotate(false)
            }
          }}
        >
          <Canvas
            shadows="percentage"
            dpr={[1, 1.25]}
            frameloop={inView ? 'always' : 'demand'}
            camera={{ position: DEFAULT_CAMERA, fov: 38 }}
            style={{ touchAction: 'pan-y' }}
            className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
            gl={{ antialias: true, powerPreference: 'default' }}
            aria-label="Interactive 3D architectural model of Modern Public School, Sector 37, Faridabad"
          >
            <fog attach="fog" args={[goldenHour ? '#231E26' : '#102C21', 21, 44]} />

            {/* Daylight vs Golden Hour architectural lighting */}
            <ambientLight intensity={goldenHour ? 0.34 : 0.48} color={goldenHour ? '#FFD8A8' : '#FAF7F2'} />
            <hemisphereLight
              args={goldenHour ? ['#FFBC80', '#1E2D24', 0.52] : ['#FFF6E5', '#1F4531', 0.72]}
            />
            <directionalLight
              position={goldenHour ? [-12, 8.5, 9] : [11, 15, 10]}
              intensity={goldenHour ? 1.95 : 1.7}
              color={goldenHour ? '#FFBA75' : '#FFF0D1'}
              castShadow
              shadow-mapSize={[512, 512]}
              shadow-camera-left={-12}
              shadow-camera-right={12}
              shadow-camera-top={10}
              shadow-camera-bottom={-10}
              shadow-bias={-0.0004}
            />
            <directionalLight
              position={[10, 6, -8]}
              intensity={goldenHour ? 0.68 : 0.55}
              color={goldenHour ? '#6E88B8' : '#8EBFA8'}
            />

            <Environment resolution={32} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.1}
                color={goldenHour ? '#FFD29E' : '#FFF7E8'}
                position={[0, 6, 4]}
                rotation={[Math.PI / 2.6, 0, 0]}
                scale={[12, 8, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.3}
                color={goldenHour ? '#7C8EB8' : '#A9D6C0'}
                position={[6, 2, -6]}
                rotation={[0, -Math.PI * 0.7, 0]}
                scale={[8, 6, 1]}
              />
              <Lightformer
                form="ring"
                intensity={1.2}
                color="#DFB95E"
                position={[-6, 4, 2]}
                rotation={[0, Math.PI / 2, 0]}
                scale={6}
              />
            </Environment>

            <CampusArchitecture goldenHour={goldenHour} textures={textures} />
            <ContactShadows
              position={[0, -0.45, 0]}
              frames={1}
              resolution={256}
              opacity={0.42}
              scale={22}
              blur={2.0}
              far={5}
              color="#04100B"
            />
            <ActiveGroundRing zone={activeZone} />

            <DreiSparkles
              count={goldenHour ? 32 : 12}
              scale={[15, 5, 10]}
              position={[0, 2.8, 0]}
              size={goldenHour ? 2.4 : 1.5}
              speed={0.24}
              color={goldenHour ? '#FFD27A' : '#EED48F'}
              opacity={goldenHour ? 0.8 : 0.28}
            />

            {CAMPUS_ZONES.map((zone) => (
              <ZonePin
                key={zone.id}
                zone={zone}
                active={activeZone.id === zone.id}
                hovered={hoveredPinId === zone.id}
                onHover={setHoveredPinId}
                onSelect={handleSelectZone}
              />
            ))}

            <CameraRig
              goalPos={goalPosRef.current}
              goalTarget={goalTargetRef.current}
              autoRotate={inView && autoRotate}
              isTransitioningRef={isTransitioningRef}
              controlsRef={controlsRef}
              onContextLost={() => setContextLost(true)}
            />
          </Canvas>

          {/* Top-left subtle compass badge */}
          <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#DFB95E]/35 bg-[#091C15]/75 px-3 py-1.5 text-[11px] font-semibold text-[#DFB95E] backdrop-blur-md">
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Interactive 3D Campus · Drag to Orbit</span>
            <span className="sm:hidden">3D Campus · Tap Zones Below</span>
          </div>

          {/* Top-right view & lighting controls */}
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGoldenHour((v) => !v)}
              aria-label={goldenHour ? 'Switch to Morning Daylight' : 'Switch to Golden Hour'}
              title={goldenHour ? 'Switch to Morning Daylight' : 'Switch to Golden Hour'}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-semibold transition backdrop-blur-md cursor-pointer',
                goldenHour
                  ? 'border-[#FFD27A]/60 bg-[#6E2328]/85 text-[#FFD27A]'
                  : 'border-[#DFB95E]/35 bg-[#091C15]/75 text-[#FAF7F2] hover:border-[#DFB95E] hover:text-[#DFB95E]'
              )}
            >
              {goldenHour ? <Sunset className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{goldenHour ? 'Golden Hour' : 'Daylight'}</span>
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-label={autoRotate ? 'Pause auto-rotation' : 'Resume auto-rotation'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFB95E]/35 bg-[#091C15]/75 text-[#FAF7F2] hover:border-[#DFB95E] hover:text-[#DFB95E] transition backdrop-blur-md cursor-pointer"
            >
              {autoRotate ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset camera view"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DFB95E]/35 bg-[#091C15]/75 px-2.5 text-[11px] font-semibold text-[#FAF7F2] hover:border-[#DFB95E] hover:text-[#DFB95E] transition backdrop-blur-md cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* Desktop floating selected-zone info card */}
          <div className="hidden md:block absolute bottom-4 left-4 max-w-sm rounded-2xl border border-[#DFB95E]/35 bg-[#091C15]/88 p-4 text-[#FAF7F2] shadow-[0_14px_40px_rgba(9,28,21,0.55)] backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DFB95E]">
              <Sparkles className="h-3 w-3" />
              {activeZone.stat}
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-[#FAF7F2]">
              {activeZone.label}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/80">
              {activeZone.description}
            </p>
            <button
              type="button"
              onClick={() => handleNavigate(activeZone.to)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C89B3C] px-3.5 py-1.5 text-xs font-bold text-[#091C15] hover:bg-[#DFB95E] transition cursor-pointer"
            >
              {activeZone.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile info card (keeps the 3D viewport unobstructed on narrow screens) */}
        <div className="md:hidden border-t border-[#E4DCCB] bg-[#0F2E22] p-4 text-[#FAF7F2]">
          <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#DFB95E]">
            {activeZone.stat}
          </div>
          <div className="mt-1 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold leading-tight">
                {activeZone.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#FAF7F2]/80">
                {activeZone.description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleNavigate(activeZone.to)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C89B3C] px-4 py-2 text-xs font-bold text-[#091C15] cursor-pointer"
          >
            {activeZone.cta}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Accessible External Zone Selector Pills (ideal for touch & keyboard) */}
        <div
          className="flex flex-wrap items-center gap-2 border-t border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3.5 sm:px-5"
          role="tablist"
          aria-label="Campus zones"
        >
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#56665F]">
            Jump to Zone:
          </span>
          {CAMPUS_ZONES.map((zone) => {
            const isSelected = activeZone.id === zone.id
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectZone(zone)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer',
                  isSelected
                    ? 'border-[#0F2E22] bg-[#0F2E22] text-[#DFB95E] shadow-sm'
                    : 'border-[#E4DCCB] bg-[#FDFBF7] text-[#33423B] hover:border-[#C89B3C] hover:text-[#0F2E22]'
                )}
              >
                <span
                  className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{
                    backgroundColor: zone.accent,
                    color: '#091C15',
                  }}
                >
                  {zone.num}
                </span>
                {zone.shortLabel}
              </button>
            )
          })}
        </div>
      </CampusErrorBoundary>
    </div>
  )
}
