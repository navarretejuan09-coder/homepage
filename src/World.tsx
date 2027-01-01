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

function Building({ position, color, label }: {
  position: [number, number, number]; color: string; label: string
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[2.1, 2.3, 2.1]} />
        <meshStandardMaterial color="#172438" metalness={0.55} roughness={0.32} />
      </mesh>
      <mesh position={[0, 1.18, 1.061]}>
        <planeGeometry args={[1.35, 1.25]} />
        <meshBasicMaterial color={color} transparent opacity={0.82} />
      </mesh>
      <mesh position={[0, 2.38, 0]}>
        <boxGeometry args={[2.35, 0.08, 2.35]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[1.75, 1.9, 0.24, 6]} />
        <meshStandardMaterial color="#263b55" metalness={0.4} roughness={0.5} />
      </mesh>
      <Html position={[0, 3, 0]} center distanceFactor={11}>
        <div className="world-label">{label}</div>
      </Html>
    </group>
  )
}

function Player({ onPosition }: { onPosition: (p: THREE.Vector3) => void }) {
  const group = useRef<THREE.Group>(null)
  const keys = useRef<Record<string, boolean>>({})
  const velocity = useMemo(() => new THREE.Vector3(), [])
  const { camera } = useThree()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        keys.current[e.code] = true
      }
    }
    const up = (e: KeyboardEvent) => { keys.current[e.code] = false }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  useFrame((_, delta) => {
    if (!group.current) return
    const forward = Number(keys.current.KeyW || keys.current.ArrowUp) - Number(keys.current.KeyS || keys.current.ArrowDown)
    const sideways = Number(keys.current.KeyD || keys.current.ArrowRight) - Number(keys.current.KeyA || keys.current.ArrowLeft)
    velocity.set(sideways, 0, forward)
    if (velocity.lengthSq() > 0) {
      velocity.normalize().multiplyScalar(5 * Math.min(delta, 0.05))
      const direction = new THREE.Vector3(velocity.x, 0, velocity.z)
      const cameraForward = new THREE.Vector3()
      camera.getWorldDirection(cameraForward)
      cameraForward.y = 0
      cameraForward.normalize()
      const right = new THREE.Vector3().crossVectors(cameraForward, new THREE.Vector3(0, 1, 0)).negate()
      const move = right.multiplyScalar(direction.x).add(cameraForward.multiplyScalar(direction.z))
      const candidate = group.current.position.clone().add(move)
      const hitsStation = sites.some((site) =>
        Math.hypot(candidate.x - site.position[0], candidate.z - site.position[2]) < 1.45
      )
      if (!hitsStation) group.current.position.copy(candidate)
      group.current.rotation.y = Math.atan2(move.x, move.z)
      group.current.position.x = THREE.MathUtils.clamp(group.current.position.x, -10, 10)
      group.current.position.z = THREE.MathUtils.clamp(group.current.position.z, -10, 5)
    }
    onPosition(group.current.position.clone())
  })

  return (
    <group ref={group} position={[0, 0.15, 3]}>
      <mesh position={[0, 0.65, 0]} castShadow>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial color="#dce8ff" metalness={0.72} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.32, 0.22, 8]} />
        <meshStandardMaterial color="#8aaeff" metalness={0.55} />
      </mesh>
      <mesh position={[0, 1.28, 0]}>
        <torusGeometry args={[0.62, 0.025, 8, 32]} />
        <meshBasicMaterial color="#8aaeff" />
      </mesh>
      <pointLight position={[0, 1, 0]} color="#8aaeff" intensity={1.2} distance={3} />
    </group>
  )
}

function City() {
  const buildings = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    x: ((i * 17) % 23) - 11,
    z: -10 - ((i * 13) % 15),
    h: 2 + ((i * 7) % 8),
    w: 0.7 + ((i * 3) % 5) * 0.18,
  })), [])
  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2 - 0.1, b.z]} castShadow>
          <boxGeometry args={[b.w, b.h, b.w]} />
          <meshStandardMaterial color={i % 3 === 0 ? '#26364d' : '#17263b'} metalness={0.5} roughness={0.38} />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  const playerPosition = useRef(new THREE.Vector3(0, 0, 3))
  const controls = useRef<any>(null)
  const setNearby = useGameStore((s) => s.setNearby)
  const openPanel = useGameStore((s) => s.openPanel)

  useFrame(() => {
    const p = playerPosition.current
    const target = new THREE.Vector3(p.x, p.y + 0.6, p.z)
    if (controls.current) {
      controls.current.target.lerp(target, 0.08)
      controls.current.update()
    }
    let nearest: Destination | null = null
    let distance = 2.8
    sites.forEach((site) => {
      const d = Math.hypot(p.x - site.position[0], p.z - site.position[2])
      if (d < distance) { distance = d; nearest = site.id }
    })
    setNearby(nearest)
  })

  useEffect(() => {
    const interact = (e: KeyboardEvent) => {
      if (e.code !== 'KeyE') return
      const state = useGameStore.getState()
      if (state.nearby && !state.activePanel) openPanel(state.nearby)
    }
    window.addEventListener('keydown', interact)
    return () => window.removeEventListener('keydown', interact)
  }, [openPanel])

  return (
    <>
      <color attach="background" args={['#080d17']} />
      <fog attach="fog" args={['#080d17', 15, 42]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[8, 14, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 5, -4]} color="#557dff" intensity={16} distance={24} />
      <OrbitControls ref={controls} target={[0, 0.6, 3]} enablePan={false} minDistance={6} maxDistance={18} maxPolarAngle={Math.PI / 2.05} />
      <Stars radius={80} depth={45} count={1200} factor={3} saturation={0.1} fade speed={0.3} />
      <City />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, -2]} receiveShadow>
        <planeGeometry args={[24, 28]} />
        <meshStandardMaterial color="#101b2a" metalness={0.35} roughness={0.75} />
      </mesh>
      <gridHelper args={[24, 24, '#314563', '#1b2b40']} position={[0, -0.16, -2]} />
      {sites.map((site) => (
        <Building key={site.id} position={site.position} color={site.color} label={site.label} />
      ))}
      <Player onPosition={(p) => { playerPosition.current.copy(p) }} />
    </>
  )
}

export default function World() {
  return <Canvas shadows camera={{ position: [0, 7, 13], fov: 48 }} dpr={[1, 1.6]}>
    <Scene />
  </Canvas>
}
