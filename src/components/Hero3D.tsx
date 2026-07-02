import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, PointMaterial, Points } from '@react-three/drei'
import * as THREE from 'three'

/** 별처럼 흩뿌려진 입자들 — 천천히 회전한다 */
function ParticleField() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 2200
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // 반지름 5~14 사이의 구 껍질에 고르게 분포
      const r = 5 + Math.random() * 9
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.02
    ref.current.rotation.x += delta * 0.006
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#8fd8ff"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.65}
      />
    </Points>
  )
}

/** 중앙의 일렁이는 에너지 구체 */
function CoreOrb() {
  const wireframe = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!wireframe.current) return
    wireframe.current.rotation.y = -state.clock.elapsedTime * 0.12
    wireframe.current.rotation.z = state.clock.elapsedTime * 0.05
  })

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      <mesh scale={2}>
        <icosahedronGeometry args={[1, 48]} />
        <MeshDistortMaterial
          color="#6d5dff"
          emissive="#20125e"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.35}
          distort={0.4}
          speed={1.6}
        />
      </mesh>
      {/* 구체를 감싸는 와이어프레임 */}
      <mesh ref={wireframe} scale={2.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#3ee6ff" wireframe transparent opacity={0.12} />
      </mesh>
    </Float>
  )
}

/** 구체 주위를 도는 얇은 궤도 링 */
function OrbitRing({
  radius,
  tilt,
  color,
  speed,
}: {
  radius: number
  tilt: number
  color: string
  speed: number
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * speed
  })

  return (
    <group ref={group} rotation={[tilt, 0.4, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.012, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
      {/* 링 위를 도는 작은 점 */}
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  )
}

/** 마우스를 따라 카메라가 살짝 기울어지는 패럴랙스 */
function Rig() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame(({ camera }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 0.7, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.current.y * 0.5, 0.04)
    camera.lookAt(0, 0, 0)
  })

  return null
}

/** 히어로 배경 전체 3D 씬 */
export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 4, 6]} intensity={80} color="#3ee6ff" />
      <pointLight position={[-6, -4, -2]} intensity={60} color="#ff6ec7" />
      <ParticleField />
      <CoreOrb />
      <OrbitRing radius={3.3} tilt={1.25} color="#3ee6ff" speed={0.25} />
      <OrbitRing radius={3.9} tilt={1.05} color="#ff6ec7" speed={-0.18} />
      <Rig />
    </Canvas>
  )
}
