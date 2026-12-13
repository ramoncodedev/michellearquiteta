// Maquete procedural que acompanha o scroll. Cada quarto do progresso é uma etapa:
// planta → paredes e móveis → materiais → luz
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { FURNITURE, WALLS } from './layout.js'
import { PLAN_SIZE, createPlanTexture, drawPlan } from './planTexture.js'

const clamp = THREE.MathUtils.clamp
const lerp = THREE.MathUtils.lerp
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

const CLAY = new THREE.Color('#efe8da')
const PALETTE = {
  floor: '#d9cdb8', wall: '#e8dfce', olive: '#59603a', wood: '#a8774a', stone: '#f1ebe0',
  linen: '#ddd0bd', leather: '#b4703f', gold: '#c9a15a', leaf: '#55703f', water: '#7fb4b5', dark: '#2b2a24',
}

function useMaterials() {
  return useMemo(() => {
    const out = {}
    for (const [key, color] of Object.entries(PALETTE)) {
      out[key] = new THREE.MeshStandardMaterial({ color: CLAY.clone(), roughness: 0.85, metalness: 0 })
      out[key].userData.target = new THREE.Color(color)
    }
    out.led = new THREE.MeshBasicMaterial({ color: '#ffd99a', transparent: true, opacity: 0, toneMapped: false })
    return out
  }, [])
}

function Scene({ progress, still }) {
  const materials = useMaterials()
  const walls = useRef()
  const furniture = useRef()
  const plan = useRef()
  const sun = useRef()
  const hemi = useRef()
  const lamps = useRef([])
  const eased = useRef(progress.current)
  const { camera, size, invalidate } = useThree()
  const aspect = size.width / size.height
  const portrait = aspect < 1
  const planTexture = useMemo(createPlanTexture, [])

  useEffect(() => {
    const draw = () => {
      drawPlan(planTexture.image, portrait)
      planTexture.needsUpdate = true
      invalidate()
    }
    draw()
    document.fonts?.ready.then(draw)
  }, [planTexture, portrait, invalidate])

  useEffect(() => () => {
    planTexture.dispose()
    Object.values(materials).forEach((m) => m.dispose())
  }, [planTexture, materials])

  useFrame((state, delta) => {
    const k = still ? 1 : 1 - Math.pow(0.001, delta)
    eased.current += (progress.current - eased.current) * k
    const p = eased.current

    // 1. planta
    const planOpacity = 1 - smooth(0.34, 0.46, p)
    plan.current.material.opacity = planOpacity
    plan.current.visible = planOpacity > 0.001
    // 2. paredes e móveis
    walls.current.children.forEach((w, i) => {
      const t = smooth(0.24 + i * 0.004, 0.34 + i * 0.004, p)
      w.scale.y = Math.max(t, 0.001)
      w.visible = t > 0.001
    })
    furniture.current.children.forEach((f, i) => {
      const t = smooth(0.3 + i * 0.004, 0.38 + i * 0.004, p)
      f.visible = t > 0.001
      f.scale.setScalar(Math.max(t, 0.001))
      f.position.y = (1 - t) * 1.6
    })
    // 3. materiais: já coloridos quando a etapa 3 (p = 0.5) entra
    const mat = smooth(0.44, 0.52, p)
    for (const m of Object.values(materials)) {
      if (m.userData.target) m.color.copy(CLAY).lerp(m.userData.target, mat)
    }
    // 4. luz
    const night = smooth(0.72, 0.82, p)
    materials.led.opacity = night
    hemi.current.intensity = 1.5 - night * 0.95
    sun.current.intensity = 1.9 - night * 1.45
    lamps.current.forEach((l) => l && (l.intensity = night * 7))

    // câmera: de planta vista de cima para perspectiva, sempre enquadrando o modelo inteiro
    const tilt = smooth(0.22, 0.4, p)
    const turn = smooth(0.4, 1, p)
    const angle = portrait
      ? Math.PI / 2 + tilt * 0.2 - turn * 0.34
      : tilt * 0.5 + turn * 0.3
    const polar = lerp(0.001, 0.82, tilt)
    const [w, d] = PLAN_SIZE
    const wide = Math.abs(w * Math.cos(angle)) + Math.abs(d * Math.sin(angle))
    const deep = Math.abs(w * Math.sin(angle)) + Math.abs(d * Math.cos(angle))
    const view = 2 * Math.tan(THREE.MathUtils.degToRad(17))
    const radius = Math.max(wide / (view * aspect), (deep * Math.cos(polar) + 1.9 * Math.sin(polar)) / view) * (1.06 + tilt * 0.06)
    camera.position.set(
      Math.sin(angle) * Math.sin(polar) * radius,
      Math.cos(polar) * radius,
      Math.cos(angle) * Math.sin(polar) * radius,
    )
    camera.lookAt(0, 0, 0)
    if (still && Math.abs(progress.current - eased.current) > 0.001) invalidate()
  })

  useEffect(() => invalidate())

  return (
    <>
      <hemisphereLight ref={hemi} args={['#fff7e8', '#6b6048', 1.5]} />
      <directionalLight
        ref={sun}
        position={[6, 10, 4]}
        intensity={1.9}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0005}
      />
      {[[-2.6, -1.4], [2.4, -1.2], [-2.2, 2], [2.8, 2]].map(([x, z], i) => (
        <pointLight key={i} ref={(el) => (lamps.current[i] = el)} position={[x, 1.7, z]} color="#ffb765" intensity={0} distance={6} />
      ))}

      <mesh position={[0, -0.16, 0]} receiveShadow material={materials.floor}>
        <boxGeometry args={[PLAN_SIZE[0], 0.3, PLAN_SIZE[1]]} />
      </mesh>
      <mesh ref={plan} position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={PLAN_SIZE} />
        <meshBasicMaterial map={planTexture} transparent toneMapped={false} />
      </mesh>

      <group ref={walls}>
        {WALLS.map(([x, z, w, d, h, m], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, h / 2, 0]} material={materials[m]} castShadow receiveShadow>
              <boxGeometry args={[w, h, d]} />
            </mesh>
          </group>
        ))}
      </group>

      <group ref={furniture}>
        {FURNITURE.map((item, i) => (
          <group key={i}>
            {item.map(([shape, m, pos, dim], j) => (
              <mesh key={j} position={pos} material={materials[m]} castShadow={m !== 'led'} receiveShadow>
                {shape === 'box' && <boxGeometry args={dim} />}
                {shape === 'cyl' && <cylinderGeometry args={[dim[0], dim[1], dim[2], 28]} />}
                {shape === 'ball' && <icosahedronGeometry args={[dim[0], 1]} />}
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </>
  )
}

export default function Maquette({ progress, active, still, stage }) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.75]}
      camera={{ fov: 34, position: [0, 17, 0] }}
      frameloop={still ? 'demand' : active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      data-stage={stage}
    >
      <Scene progress={progress} still={still} />
    </Canvas>
  )
}
