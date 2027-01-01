import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const metal = { metalness: 0.78, roughness: 0.24 }
const darkMetal = { color: '#17263b', metalness: 0.82, roughness: 0.3 }
const glow = (color: string, intensity = 1.8) => ({ color, emissive: color, emissiveIntensity: intensity, metalness: 0.35, roughness: 0.22 })

function Ring({ radius, tube, color, rotation = [Math.PI / 2, 0, 0], speed = 0.3 }: { radius: number; tube: number; color: string; rotation?: [number, number, number]; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed })
  return <mesh ref={ref} rotation={rotation}><torusGeometry args={[radius, tube, 10, 80]}/><meshStandardMaterial {...glow(color, 1.35)}/></mesh>
}

export function ExplorerCharacter() {
  const rig = useRef<THREE.Group>(null)
  const leftArm = useRef<THREE.Group>(null)
  const rightArm = useRef<THREE.Group>(null)
  const leftLeg = useRef<THREE.Group>(null)
  const rightLeg = useRef<THREE.Group>(null)
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (rig.current) rig.current.position.y = 0.06 + Math.sin(t * 2.1) * 0.025
    if (leftArm.current) leftArm.current.rotation.x = Math.sin(t * 2.1) * 0.055
    if (rightArm.current) rightArm.current.rotation.x = -Math.sin(t * 2.1) * 0.055
    if (leftLeg.current) leftLeg.current.rotation.x = Math.sin(t * 2.1) * 0.025
    if (rightLeg.current) rightLeg.current.rotation.x = -Math.sin(t * 2.1) * 0.025
  })
  const suit = '#cbd8eb'
  const trim = '#6f8eb9'
  return <group ref={rig} scale={0.92}>
    {/* boots and articulated legs */}
    <group ref={leftLeg} position={[-0.19, 0.42, 0]}>
      <mesh position={[0, -0.12, 0]} castShadow><capsuleGeometry args={[0.115, 0.34, 5, 10]}/><meshStandardMaterial color={suit} {...metal}/></mesh>
      <mesh position={[0, -0.34, 0.075]} castShadow><boxGeometry args={[0.25, 0.13, 0.38]}/><meshStandardMaterial color="#263b59" {...metal}/></mesh>
      <mesh position={[0, -0.34, 0.27]}><boxGeometry args={[0.16, 0.035, 0.025]}/><meshStandardMaterial {...glow('#7de2d0', 2)}/></mesh>
    </group>
    <group ref={rightLeg} position={[0.19, 0.42, 0]}>
      <mesh position={[0, -0.12, 0]} castShadow><capsuleGeometry args={[0.115, 0.34, 5, 10]}/><meshStandardMaterial color={suit} {...metal}/></mesh>
      <mesh position={[0, -0.34, 0.075]} castShadow><boxGeometry args={[0.25, 0.13, 0.38]}/><meshStandardMaterial color="#263b59" {...metal}/></mesh>
      <mesh position={[0, -0.34, 0.27]}><boxGeometry args={[0.16, 0.035, 0.025]}/><meshStandardMaterial {...glow('#7de2d0', 2)}/></mesh>
    </group>
    {/* backpack */}
    <mesh position={[0, 0.91, -0.24]} castShadow><boxGeometry args={[0.48, 0.56, 0.22]}/><meshStandardMaterial color="#344c6e" {...metal}/></mesh>
    <mesh position={[0, 0.95, -0.37]}><boxGeometry args={[0.28, 0.32, 0.025]}/><meshStandardMaterial {...glow('#83a9ff', 1.7)}/></mesh>
    <mesh position={[0, 1.19, -0.24]}><boxGeometry args={[0.36, 0.07, 0.25]}/><meshStandardMaterial color="#8ba6ca" {...metal}/></mesh>
    {/* torso */}
    <mesh position={[0, 0.91, 0]} castShadow><capsuleGeometry args={[0.29, 0.43, 6, 12]}/><meshStandardMaterial color={suit} {...metal}/></mesh>
    <mesh position={[0, 0.93, 0.265]}><boxGeometry args={[0.32, 0.28, 0.035]}/><meshStandardMaterial color="#263c5b" {...metal}/></mesh>
    <mesh position={[0, 0.97, 0.289]}><boxGeometry args={[0.22, 0.08, 0.012]}/><meshStandardMaterial {...glow('#82e7d2', 2.8)}/></mesh>
    <mesh position={[0, 0.84, 0.292]}><boxGeometry args={[0.1, 0.025, 0.014]}/><meshStandardMaterial {...glow('#9cb9ff', 2)}/></mesh>
    {/* shoulders and arms */}
    <group ref={leftArm} position={[-0.34, 1.1, 0]}>
      <mesh castShadow><sphereGeometry args={[0.15, 16, 12]}/><meshStandardMaterial color={trim} {...metal}/></mesh>
      <mesh position={[0, -0.23, 0]} castShadow><capsuleGeometry args={[0.095, 0.28, 5, 10]}/><meshStandardMaterial color={suit} {...metal}/></mesh>
      <mesh position={[0, -0.43, 0.025]}><sphereGeometry args={[0.1, 12, 10]}/><meshStandardMaterial color="#405c80" {...metal}/></mesh>
    </group>
    <group ref={rightArm} position={[0.34, 1.1, 0]}>
      <mesh castShadow><sphereGeometry args={[0.15, 16, 12]}/><meshStandardMaterial color={trim} {...metal}/></mesh>
      <mesh position={[0, -0.23, 0]} castShadow><capsuleGeometry args={[0.095, 0.28, 5, 10]}/><meshStandardMaterial color={suit} {...metal}/></mesh>
      <mesh position={[0, -0.43, 0.025]}><sphereGeometry args={[0.1, 12, 10]}/><meshStandardMaterial color="#405c80" {...metal}/></mesh>
    </group>
    {/* helmet and panoramic visor */}
    <mesh position={[0, 1.48, 0]} castShadow><sphereGeometry args={[0.29, 24, 20]}/><meshStandardMaterial color="#dce8f8" metalness={0.55} roughness={0.19}/></mesh>
    <mesh position={[0, 1.49, 0.225]} scale={[0.83, 0.62, 0.32]}><sphereGeometry args={[0.25, 24, 16]}/><meshPhysicalMaterial color="#10223c" metalness={0.85} roughness={0.12} clearcoat={1} clearcoatRoughness={0.08}/></mesh>
    <mesh position={[-0.12, 1.59, 0.292]} rotation={[0, 0, -0.3]}><boxGeometry args={[0.055, 0.012, 0.012]}/><meshBasicMaterial color="#a9d9ff"/></mesh>
    <mesh position={[0, 1.19, 0]}><torusGeometry args={[0.25, 0.035, 8, 24]}/><meshStandardMaterial color="#83a9d8" {...metal}/></mesh>
    <pointLight position={[0, 1, 0.6]} color="#7de2d0" intensity={0.45} distance={2}/>
  </group>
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
