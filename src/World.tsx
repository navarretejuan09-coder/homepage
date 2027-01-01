import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from './store'
import type { Destination } from './data'

const sites: { id: Destination; label: string; position: [number, number, number]; color: string }[] = [
  { id: 'career', label: 'CAREER TERMINAL', position: [-5, 0, -2], color: '#a9c7ff' },
  { id: 'systems', label: 'INFRASTRUCTURE CORE', position: [0, 0, -6], color: '#83e1d0' },
  { id: 'ai', label: 'AI RESEARCH PORTAL', position: [5, 0, -2], color: '#c4a7ff' },
]
const playableBuildings = Array.from({ length: 42 }, (_, i) => ({
  x: ((i * 17) % 25) - 12,
  z: -10 - ((i * 13) % 19),
  w: 0.7 + ((i * 3) % 5) * 0.18,
})).filter((b) => b.x > -10.5 && b.x < 10.5 && b.z > -10.5 && b.z < 5)

function Building({ position, color, label }: { position: [number, number, number]; color: string; label: string }) {
  const active = useGameStore((s) => s.nearby === (label.startsWith('CAREER') ? 'career' : label.startsWith('INFRA') ? 'systems' : 'ai'))
  return <group position={position}>
    <mesh position={[0, 1.15, 0]} castShadow><boxGeometry args={[2.1, 2.3, 2.1]}/><meshStandardMaterial color="#172438" metalness={0.55} roughness={0.32}/></mesh>
    <mesh position={[0, 1.18, 1.061]}><planeGeometry args={[1.35, 1.25]}/><meshBasicMaterial color={color} transparent opacity={active ? 1 : 0.82}/></mesh>
    <mesh position={[0, 2.38, 0]}><boxGeometry args={[2.35, 0.08, 2.35]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 1.2 : 0.45}/></mesh>
    <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[1.75, 1.9, 0.24, 6]}/><meshStandardMaterial color="#263b55" metalness={0.4} roughness={0.5}/></mesh>
    <Html position={[0, 3, 0]} center distanceFactor={11}><div className="world-label">{label}</div></Html>
  </group>
}

function Player({ onPosition }: { onPosition: (p: THREE.Vector3) => void }) {
  const group = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const halo = useRef<THREE.Group>(null)
  const keys = useRef<Record<string, boolean>>({})
  const velocity = useMemo(() => new THREE.Vector3(), [])
  const desired = useMemo(() => new THREE.Vector3(), [])
  const forward = useMemo(() => new THREE.Vector3(), [])
  const right = useMemo(() => new THREE.Vector3(), [])
  const movement = useMemo(() => new THREE.Vector3(), [])
  const candidate = useMemo(() => new THREE.Vector3(), [])
  const { camera } = useThree()
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)'), [])

  useEffect(() => {
    const codes = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
    const down = (e: KeyboardEvent) => {
      if (!codes.includes(e.code)) return
      const target = e.target as HTMLElement | null
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName))) return
      if (useGameStore.getState().activePanel) return
      keys.current[e.code] = true
    }
    const up = (e: KeyboardEvent) => { keys.current[e.code] = false }
    const clear = () => { keys.current = {} }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    window.addEventListener('game:clear-input', clear)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
      window.removeEventListener('game:clear-input', clear)
    }
  }, [])

  useFrame((state, delta) => {
    if (!group.current) return
    const paused = Boolean(useGameStore.getState().activePanel)
    const inputX = paused ? 0 : Number(keys.current.KeyD || keys.current.ArrowRight) - Number(keys.current.KeyA || keys.current.ArrowLeft)
    const inputZ = paused ? 0 : Number(keys.current.KeyW || keys.current.ArrowUp) - Number(keys.current.KeyS || keys.current.ArrowDown)
    desired.set(inputX, 0, inputZ)
    if (desired.lengthSq() > 1) desired.normalize()
    const speed = 4.6
    velocity.lerp(desired.multiplyScalar(speed), 1 - Math.exp(-12 * Math.min(delta, 0.05)))
    const moving = velocity.lengthSq() > 0.08
    if (!paused && moving) {
      camera.getWorldDirection(forward)
      forward.y = 0
      forward.normalize()
      right.crossVectors(forward, new THREE.Vector3(0, 1, 0))
      movement.copy(right).multiplyScalar(velocity.x).addScaledVector(forward, velocity.z).multiplyScalar(Math.min(delta, 0.05))
      candidate.copy(group.current.position).add(movement)
      candidate.x = THREE.MathUtils.clamp(candidate.x, -10, 10)
      candidate.z = THREE.MathUtils.clamp(candidate.z, -10, 5)
      const hitsStation = sites.some((site) => Math.hypot(candidate.x - site.position[0], candidate.z - site.position[2]) < 1.52)
      const hitsBuilding = playableBuildings.some((b) => Math.abs(candidate.x - b.x) < b.w / 2 + 0.38 && Math.abs(candidate.z - b.z) < b.w / 2 + 0.38)
      if (!hitsStation && !hitsBuilding) group.current.position.copy(candidate)
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, Math.atan2(movement.x, movement.z), 10, delta)
    }
    const animate = !reducedMotion.matches
    const bob = animate ? (moving ? Math.abs(Math.sin(state.clock.elapsedTime * 11)) * 0.09 : Math.sin(state.clock.elapsedTime * 1.8) * 0.025) : 0
    if (core.current) { core.current.position.y = 0.65 + bob; if (animate) core.current.rotation.y += delta * (moving ? 2.2 : 0.35) }
    if (halo.current && animate) halo.current.rotation.y += delta * (moving ? 1.4 : 0.45)
    onPosition(group.current.position)
  })

  return <group ref={group} position={[0, 0.15, 3]}>
    <mesh ref={core} position={[0, 0.65, 0]} castShadow><icosahedronGeometry args={[0.52, 1]}/><meshStandardMaterial color="#dce8ff" metalness={0.72} roughness={0.22}/></mesh>
    <mesh position={[0, 0.05, 0]} castShadow><cylinderGeometry args={[0.24, 0.32, 0.22, 8]}/><meshStandardMaterial color="#8aaeff" metalness={0.55}/></mesh>
    <group ref={halo} position={[0, 1.28, 0]}><mesh><torusGeometry args={[0.62, 0.025, 8, 32]}/><meshBasicMaterial color="#8aaeff"/></mesh><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.42, 0.012, 6, 32]}/><meshBasicMaterial color="#75dfc3"/></mesh></group>
    <pointLight position={[0, 1, 0]} color="#8aaeff" intensity={1.2} distance={3}/>
  </group>
}

function City() {
  const buildings = useMemo(() => Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 17) % 25) - 12, z: -10 - ((i * 13) % 19),
    h: 2.5 + ((i * 7) % 10), w: 0.7 + ((i * 3) % 5) * 0.18,
  })), [])
  return <group>
    {buildings.map((b, i) => <group key={i} position={[b.x, 0, b.z]}>
      <mesh position={[0, b.h / 2 - 0.1, 0]} castShadow><boxGeometry args={[b.w, b.h, b.w]}/><meshStandardMaterial color={i % 3 === 0 ? '#263b55' : '#17263b'} metalness={0.52} roughness={0.38}/></mesh>
      <mesh position={[0, b.h * 0.58, b.w / 2 + 0.006]}><planeGeometry args={[b.w * 0.62, Math.max(0.4, b.h * 0.5)]}/><meshBasicMaterial color={i % 2 ? '#83e1d0' : '#789fff'} transparent opacity={0.16}/></mesh>
      <mesh position={[0, b.h + 0.03, 0]}><boxGeometry args={[b.w * 0.72, 0.06, b.w * 0.72]}/><meshBasicMaterial color="#83a9e8" transparent opacity={0.5}/></mesh>
    </group>)}
    {[-8, -3, 2].map((z) => <group key={z} position={[0, -0.05, z]}><mesh><boxGeometry args={[1.2, 0.035, 8]}/><meshStandardMaterial color="#263b55"/></mesh><mesh position={[-0.78, 0.02, 0]}><boxGeometry args={[0.08, 0.05, 8]}/><meshBasicMaterial color="#83e1d0"/></mesh><mesh position={[0.78, 0.02, 0]}><boxGeometry args={[0.08, 0.05, 8]}/><meshBasicMaterial color="#83e1d0"/></mesh></group>)}
    {Array.from({ length: 8 }, (_, i) => <group key={i} position={[i % 2 ? 9 : -9, 0, -12 + i * 2.5]}><mesh position={[0, 1.25, 0]}><cylinderGeometry args={[0.035, 0.05, 2.5, 6]}/><meshStandardMaterial color="#526a89"/></mesh><mesh position={[0, 2.5, 0]}><sphereGeometry args={[0.16, 8, 8]}/><meshBasicMaterial color="#9fc0ff"/></mesh></group>)}
  </group>
}

function Scene() {
  const playerPosition = useRef(new THREE.Vector3(0, 0, 3))
  const controls = useRef<OrbitControls | null>(null)
  const lastPlayerSync = useRef(new THREE.Vector3(999, 999, 999))
  const lastNearby = useRef<Destination | null>(null)
  const target = useMemo(() => new THREE.Vector3(), [])
  const setPlayer = useGameStore((s) => s.setPlayer)
  const setNearby = useGameStore((s) => s.setNearby)
  const openPanel = useGameStore((s) => s.openPanel)

  useFrame(() => {
    const p = playerPosition.current
    target.set(p.x, p.y + 0.6, p.z)
    if (lastPlayerSync.current.distanceTo(p) > 0.16) { setPlayer(p.x, p.z); lastPlayerSync.current.copy(p) }
    if (controls.current) { controls.current.target.lerp(target, 0.08); controls.current.update() }
    let nearest: Destination | null = null
    let distance = 2.8
    sites.forEach((site) => { const d = Math.hypot(p.x - site.position[0], p.z - site.position[2]); if (d < distance) { distance = d; nearest = site.id } })
    if (lastNearby.current !== nearest) { lastNearby.current = nearest; setNearby(nearest) }
  })

  useEffect(() => {
    const interact = (e: KeyboardEvent) => {
      if (e.code !== 'KeyE' || useGameStore.getState().activePanel) return
      const targetElement = e.target as HTMLElement | null
      if (targetElement && ['INPUT', 'TEXTAREA', 'BUTTON', 'A'].includes(targetElement.tagName)) return
      const state = useGameStore.getState()
      if (state.nearby) { e.preventDefault(); openPanel(state.nearby) }
    }
    const resetCamera = () => controls.current?.reset()
    window.addEventListener('keydown', interact)
    window.addEventListener('game:reset-camera', resetCamera)
    return () => { window.removeEventListener('keydown', interact); window.removeEventListener('game:reset-camera', resetCamera) }
  }, [openPanel])

  return <>
    <color attach="background" args={['#080d17']}/><fog attach="fog" args={['#080d17', 15, 42]}/>
    <ambientLight intensity={0.7}/><directionalLight position={[8, 14, 6]} intensity={1.7} castShadow shadow-mapSize={[768, 768]}/>
    <pointLight position={[0, 5, -4]} color="#557dff" intensity={12} distance={24}/>
    <OrbitControls ref={controls} target={[0, 0.6, 3]} enablePan={false} minDistance={7} maxDistance={16} maxPolarAngle={Math.PI / 2.12} minPolarAngle={0.35} enableDamping dampingFactor={0.08}/>
    <Stars radius={80} depth={45} count={650} factor={2.5} saturation={0.1} fade speed={0.15}/>
    <City/>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, -2]} receiveShadow><planeGeometry args={[24, 28]}/><meshStandardMaterial color="#101b2a" metalness={0.35} roughness={0.75}/></mesh>
    <gridHelper args={[24, 24, '#314563', '#1b2b40']} position={[0, -0.16, -2]}/>
    {sites.map((site) => <Building key={site.id} position={site.position} color={site.color} label={site.label}/>)}
    <Player onPosition={(p) => { playerPosition.current.copy(p) }}/>
  </>
}

export default function World() {
  return <Canvas shadows camera={{ position: [0, 7, 13], fov: 48 }} dpr={[1, 1.25]} gl={{ antialias: true, powerPreference: 'high-performance' }}><Scene/></Canvas>
}
