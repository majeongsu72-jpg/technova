import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** 금빛 입자로 이루어진 DNA 이중 나선 */
function GoldenHelix() {
  const spin = useRef<THREE.Group>(null)

  const { positions, colors } = useMemo(() => {
    const pts: number[] = []
    const cols: number[] = []
    const gold = new THREE.Color('#e0b57f')
    const amber = new THREE.Color('#7c4f22')
    const cream = new THREE.Color('#fff3da')

    const turns = 4.5
    const height = 12
    const radius = 1.15
    const perStrand = 1100

    // 두 가닥의 나선
    for (let s = 0; s < 2; s++) {
      for (let i = 0; i < perStrand; i++) {
        const t = i / perStrand
        const angle = t * Math.PI * 2 * turns + s * Math.PI
        const r = radius + (Math.random() - 0.5) * 0.22
        pts.push(
          Math.cos(angle) * r + (Math.random() - 0.5) * 0.12,
          (t - 0.5) * height + (Math.random() - 0.5) * 0.08,
          Math.sin(angle) * r + (Math.random() - 0.5) * 0.12,
        )
        const c = gold.clone().lerp(s === 0 ? cream : amber, Math.random() * 0.85)
        cols.push(c.r, c.g, c.b)
      }
    }

    // 두 가닥을 잇는 가로대 (사다리 발판)
    const rungs = 30
    for (let i = 0; i <= rungs; i++) {
      const t = i / rungs
      const angle = t * Math.PI * 2 * turns
      for (let j = 0; j <= 12; j++) {
        const k = (j / 12) * 2 - 1 // -1 ~ 1
        pts.push(
          Math.cos(angle) * radius * k,
          (t - 0.5) * height,
          Math.sin(angle) * radius * k,
        )
        const c = amber.clone().lerp(gold, Math.random() * 0.7)
        cols.push(c.r, c.g, c.b)
      }
    }

    return {
      positions: new Float32Array(pts),
      colors: new Float32Array(cols),
    }
  }, [])

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y += delta * 0.16
  })

  // 바깥 group: 화면 대각선으로 기울임 / 안쪽 group: 나선 축 회전
  return (
    <group position={[1.4, 0, 0]} rotation={[0, 0, -0.6]}>
      <group ref={spin}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            vertexColors
            size={0.055}
            sizeAttenuation
            transparent
            opacity={0.95}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  )
}

/** 주변을 떠다니는 미세한 금빛 먼지 */
function GoldDust() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 1500
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 10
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
    ref.current.rotation.y += delta * 0.012
    ref.current.rotation.x += delta * 0.004
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#a87d48"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** 마우스를 따라 카메라가 아주 느리게 기울어지는 패럴랙스 */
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
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 0.5, 0.03)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.current.y * 0.35, 0.03)
    camera.lookAt(0, 0, 0)
  })

  return null
}

/** 히어로 배경 전체 3D 씬 */
export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={['#070706', 8, 17]} />
      <GoldenHelix />
      <GoldDust />
      <Rig />
    </Canvas>
  )
}
