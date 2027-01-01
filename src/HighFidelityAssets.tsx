import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const metal = { metalness: 0.78, roughness: 0.24 }
const glow = (color: string, intensity = 1.8) => ({ color, emissive: color, emissiveIntensity: intensity, metalness: 0.35, roughness: 0.22 })

function Ring({ radius, tube, color, rotation = [Math.PI / 2, 0, 0], speed = 0.3 }: { radius: number; tube: number; color: string; rotation?: [number, number, number]; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed })
  return <mesh ref={ref} rotation={rotation}><torusGeometry args={[radius, tube, 10, 80]}/><meshStandardMaterial {...glow(color, 1.35)}/></mesh>
}

export function FuturisticCar() {
  const wheels = useRef<THREE.Group>(null)
  const chassis = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (chassis.current) chassis.current.position.y = Math.sin(t * 2.4) * 0.012
    if (wheels.current) wheels.current.children.forEach((wheel) => { wheel.rotation.x += delta * 0.8 })
  })
  const tire = '#080e19'
  return <group ref={chassis} scale={0.92}>
    {/* low, wide electric grand-tourer silhouette */}
    <mesh position={[0, 0.43, 0]} castShadow receiveShadow><boxGeometry args={[1.18, 0.34, 2.05]}/><meshPhysicalMaterial color="#a9c7e8" metalness={0.86} roughness={0.19} clearcoat={1}/></mesh>
    <mesh position={[0, 0.67, -0.12]} castShadow><boxGeometry args={[0.91, 0.43, 1.02]}/><meshPhysicalMaterial color="#142b49" metalness={0.8} roughness={0.12} clearcoat={1} transmission={0.08}/></mesh>
    <mesh position={[0, 0.88, -0.1]}><boxGeometry args={[0.72, 0.035, 0.75]}/><meshStandardMaterial color="#6f91ba" metalness={0.75} roughness={0.18}/></mesh>
    <mesh position={[0, 0.68, 0.405]}><boxGeometry args={[0.82, 0.28, 0.025]}/><meshStandardMaterial color="#10223b" metalness={0.9} roughness={0.12}/></mesh>
    <mesh position={[0, 0.69, 0.424]}><boxGeometry args={[0.68, 0.045, 0.018]}/><meshBasicMaterial color="#91d9ff"/></mesh>
    <mesh position={[0, 0.27, 0.91]}><boxGeometry args={[0.9, 0.09, 0.08]}/><meshStandardMaterial color="#253f60" metalness={0.8}/></mesh>
    <mesh position={[0, 0.29, 0.965]}><boxGeometry args={[0.68, 0.035, 0.018]}/><meshBasicMaterial color="#a9eaff"/></mesh>
    <mesh position={[0, 0.28, -1.03]}><boxGeometry args={[0.86, 0.08, 0.07]}/><meshStandardMaterial color="#263b59" metalness={0.8}/></mesh>
    <mesh position={[0, 0.31, -1.075]}><boxGeometry args={[0.62, 0.035, 0.018]}/><meshBasicMaterial color="#ff718e"/></mesh>
    {[-1, 1].map((side) => <group key={side}>
      <mesh position={[side * 0.59, 0.48, 0.2]}><boxGeometry args={[0.045, 0.07, 0.3]}/><meshStandardMaterial color="#83e1d0" emissive="#83e1d0" emissiveIntensity={1.8}/></mesh>
      <mesh position={[side * 0.59, 0.47, -0.48]}><boxGeometry args={[0.045, 0.06, 0.25]}/><meshStandardMaterial color="#83a9ff" emissive="#83a9ff" emissiveIntensity={1.3}/></mesh>
    </group>)}
    <group ref={wheels}>{[-1, 1].flatMap((side) => [-0.68, 0.68].map((z) => <group key={side + ':' + z} position={[side * 0.57, 0.28, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow><cylinderGeometry args={[0.24, 0.24, 0.16, 24]}/><meshStandardMaterial color={tire} metalness={0.35} roughness={0.72}/></mesh>
      <mesh position={[0, side * 0.09, 0]}><cylinderGeometry args={[0.125, 0.125, 0.018, 16]}/><meshStandardMaterial color="#9db8d7" metalness={0.9} roughness={0.2}/></mesh>
      <mesh position={[0, side * 0.102, 0]}><cylinderGeometry args={[0.045, 0.045, 0.02, 12]}/><meshStandardMaterial color="#83e1d0" emissive="#83e1d0" emissiveIntensity={1.4}/></mesh>
    </group>))}</group>
    <mesh position={[0, 0.16, 0]}><boxGeometry args={[0.8, 0.035, 1.55]}/><meshBasicMaterial color="#70dccc" transparent opacity={0.65}/></mesh>
    <pointLight position={[0, 0.25, 1.1]} color="#9edfff" intensity={1.2} distance={3}/>
  </group>
}
const routeSpecs = [
  { id: 'career', color: '#8fbaff', points: [[0, 0.03, 3], [-2.1, 0.03, 2], [-4.2, 0.03, 0], [-5, 0.03, -2]] },
  { id: 'systems', color: '#79e2cc', points: [[0, 0.03, 3], [0.2, 0.03, 0.5], [0, 0.03, -3], [0, 0.03, -6]] },
  { id: 'ai', color: '#bea4ff', points: [[0, 0.03, 3], [2.1, 0.03, 2], [4.2, 0.03, 0], [5, 0.03, -2]] },
] as const

export function RouteNetwork() {
  return <group>{routeSpecs.map((route) => {
    const curve = new THREE.CatmullRomCurve3(route.points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    return <group key={route.id}>
      <mesh><tubeGeometry args={[curve, 48, 0.24, 8, false]}/><meshStandardMaterial color="#152a43" metalness={0.65} roughness={0.38}/></mesh>
      <mesh><tubeGeometry args={[curve, 48, 0.025, 8, false]}/><meshBasicMaterial color={route.color}/></mesh>
      {[0.18, 0.38, 0.58, 0.78].map((t) => { const p = curve.getPoint(t); return <mesh key={t} position={[p.x, p.y + 0.06, p.z]}><sphereGeometry args={[0.055, 10, 8]}/><meshBasicMaterial color={route.color}/></mesh> })}
    </group>
  })}</group>
}

function PlatformBase({ color }: { color: string }) {
  return <group>
    <mesh position={[0, 0.13, 0]} receiveShadow><cylinderGeometry args={[1.8, 2, 0.26, 12]}/><meshStandardMaterial color="#17283e" {...metal}/></mesh>
    <mesh position={[0, 0.28, 0]}><cylinderGeometry args={[1.56, 1.72, 0.08, 12]}/><meshStandardMaterial color="#304765" metalness={0.72} roughness={0.27}/></mesh>
    <Ring radius={1.66} tube={0.035} color={color}/>
    <Ring radius={1.24} tube={0.018} color={color} rotation={[0, 0, 0]} speed={-0.22}/>
    <mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.78, 0.95, 0.12, 10]}/><meshStandardMaterial color="#243c5a" {...metal}/></mesh>
  </group>
}

function CareerArchive() {
  const orbit = useRef<THREE.Group>(null)
  useFrame((_, d) => { if (orbit.current) orbit.current.rotation.y += d * 0.16 })
  return <group>
    <PlatformBase color="#91baff"/>
    <mesh position={[0, 1.35, 0]} castShadow><cylinderGeometry args={[0.78, 0.9, 1.85, 8]}/><meshStandardMaterial color="#1d3453" {...metal}/></mesh>
    <mesh position={[0, 1.35, 0.79]}><planeGeometry args={[1.08, 1.38]}/><meshStandardMaterial color="#172f50" emissive="#315b91" emissiveIntensity={0.5} metalness={0.45} roughness={0.2}/></mesh>
    {[0.65, 0.92, 1.19, 1.46, 1.73, 2.0].map((y, i) => <group key={y} position={[0, y, 0.81]}><mesh position={[0, 0, 0.012]}><boxGeometry args={[0.68 - (i % 2) * 0.13, 0.025, 0.02]}/><meshStandardMaterial {...glow(i % 2 ? '#8be5d6' : '#8bb5ff', 1.5)}/></mesh><mesh position={[-0.43, 0, 0.02]}><sphereGeometry args={[0.045, 10, 8]}/><meshStandardMaterial {...glow('#d5e6ff', 2)}/></mesh></group>)}
    <group ref={orbit}>{[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, i * Math.PI / 2, 0]}><mesh position={[1.28, 1.45, 0]}><boxGeometry args={[0.26, 0.56, 0.12]}/><meshStandardMaterial color="#314f78" {...metal}/></mesh><mesh position={[1.28, 1.45, 0.07]}><boxGeometry args={[0.13, 0.34, 0.025]}/><meshStandardMaterial {...glow('#9fc2ff', 2)}/></mesh></group>)}</group>
    <mesh position={[0, 2.45, 0]}><octahedronGeometry args={[0.32, 1]}/><meshStandardMaterial color="#d8e8ff" emissive="#789fff" emissiveIntensity={1.5} metalness={0.6}/></mesh>
    <Ring radius={0.98} tube={0.018} color="#a9c7ff" rotation={[Math.PI / 2.8, 0.3, 0]}/>
    <Html position={[0, 2.9, 0]} center distanceFactor={10}><div className="world-label">CAREER ARCHIVE</div></Html>
  </group>
}

function InfrastructureCore() {
  const rings = useRef<THREE.Group>(null)
  useFrame((_, d) => { if (rings.current) rings.current.rotation.y -= d * 0.12 })
  return <group>
    <PlatformBase color="#74dfc6"/>
    <mesh position={[0, 1.35, 0]} castShadow><boxGeometry args={[1.42, 1.9, 1.42]}/><meshStandardMaterial color="#1a2c42" {...metal}/></mesh>
    {[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, i * Math.PI / 2, 0]}><mesh position={[0, 1.35, 0.73]}><planeGeometry args={[0.95, 1.45]}/><meshStandardMaterial color="#10243a" emissive="#0c3b49" emissiveIntensity={0.7} metalness={0.55}/></mesh>{[0.8, 1.05, 1.3, 1.55, 1.8].map((y, j) => <mesh key={y} position={[(j - 2) * 0.14, y, 0.75]}><boxGeometry args={[0.075, 0.035, 0.025]}/><meshStandardMaterial {...glow(j % 2 ? '#7ce5d1' : '#82b5ff', 2)}/></mesh>)}</group>)}
    <group ref={rings} position={[0, 1.35, 0]}>{[1.22, 1.48, 1.72].map((r, i) => <Ring key={r} radius={r} tube={0.025} color={i === 1 ? '#7de2d0' : '#6da9b7'} rotation={[Math.PI / 2 + i * 0.35, i * 0.3, 0]} speed={0.15 * (i + 1)}/>)}</group>
    {[0, 1, 2, 3, 4, 5].map((i) => <group key={i} rotation={[0, i * Math.PI / 3, 0]}><mesh position={[1.68, 1.38, 0]}><boxGeometry args={[0.12, 0.48, 0.12]}/><meshStandardMaterial color="#4b708a" {...metal}/></mesh><mesh position={[1.68, 1.65, 0]}><sphereGeometry args={[0.09, 12, 10]}/><meshStandardMaterial {...glow('#8be5d6', 2.5)}/></mesh></group>)}
    <mesh position={[0, 2.55, 0]}><icosahedronGeometry args={[0.24, 1]}/><meshStandardMaterial color="#d5fff4" emissive="#4ac9b1" emissiveIntensity={2.1} metalness={0.65}/></mesh>
    <Html position={[0, 2.95, 0]} center distanceFactor={10}><div className="world-label">INFRASTRUCTURE CORE</div></Html>
  </group>
}

function AIResearchPortal() {
  const portal = useRef<THREE.Group>(null)
  useFrame((state) => { if (portal.current) { portal.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.24) * 0.12; portal.current.position.y = 1.48 + Math.sin(state.clock.elapsedTime * 0.8) * 0.045 } })
  return <group>
    <PlatformBase color="#b59bff"/>
    <group ref={portal} position={[0, 1.48, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[1.05, 0.12, 12, 64]}/><meshStandardMaterial color="#493d78" metalness={0.8} roughness={0.2}/></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.92, 0.035, 10, 64]}/><meshStandardMaterial {...glow('#bca4ff', 2.4)}/></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.72, 0.018, 8, 64]}/><meshStandardMaterial {...glow('#7de2d0', 1.8)}/></mesh>
      <mesh position={[0, 0, 0]}><sphereGeometry args={[0.42, 24, 20]}/><meshPhysicalMaterial color="#493c7c" emissive="#6f4dbb" emissiveIntensity={0.9} metalness={0.65} roughness={0.18} transmission={0.12} thickness={0.5}/></mesh>
      <mesh position={[0, 0, 0]}><icosahedronGeometry args={[0.25, 1]}/><meshStandardMaterial color="#e2d7ff" emissive="#a88aff" emissiveIntensity={2.5} metalness={0.5}/></mesh>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <group key={i} rotation={[0, i * Math.PI / 4, 0]}><mesh position={[1.34, 0, 0]}><sphereGeometry args={[0.075, 12, 10]}/><meshStandardMaterial {...glow(i % 2 ? '#c4a7ff' : '#82e4d5', 2.6)}/></mesh><mesh position={[1.18, 0, 0]}><boxGeometry args={[0.32, 0.018, 0.018]}/><meshStandardMaterial {...glow('#8d79c9', 1.2)}/></mesh></group>)}
      <Ring radius={1.56} tube={0.018} color="#b59bff" rotation={[Math.PI / 2, 0.4, 0]}/>
    </group>
    <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.45, 0.68, 0.28, 8]}/><meshStandardMaterial color="#302b50" {...metal}/></mesh>
    <Html position={[0, 2.95, 0]} center distanceFactor={10}><div className="world-label">AI RESEARCH PORTAL</div></Html>
  </group>
}

export function PlatformAsset({ id }: { id: 'career' | 'systems' | 'ai' }) {
  if (id === 'career') return <CareerArchive/>
  if (id === 'systems') return <InfrastructureCore/>
  return <AIResearchPortal/>
}
