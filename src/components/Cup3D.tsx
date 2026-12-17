'use client'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

type Colors = [string, string]

const leaf = 'M0 30C-5 22-24 18-24 4-24-6-12-8-8-2-12-14-4-20 0-12 4-20 12-14 8-2 12-8 24-6 24 4 24 18 5 22 0 30Z'
const veins = 'M0 24V-8M0 16C-7 12-15 10-17 4M0 16C7 12 15 10 17 4M0 5C-4 2-5 0-5-4M0 5C4 2 5 0 5-4'

function paintLatte(canvas: HTMLCanvasElement, [base, milk]: Colors) {
  const g = canvas.getContext('2d')!
  const s = canvas.width
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.fillStyle = base
  g.fillRect(0, 0, s, s)
  const edge = g.createRadialGradient(s / 2, s / 2, s * 0.3, s / 2, s / 2, s * 0.5)
  edge.addColorStop(0, 'rgba(42,26,17,0)')
  edge.addColorStop(1, 'rgba(42,26,17,.28)')
  g.fillStyle = edge
  g.fillRect(0, 0, s, s)
  const k = (s / 100) * 1.25
  g.setTransform(k, 0, 0, k, s / 2, s / 2 - s * 0.05)
  g.lineJoin = 'round'
  g.strokeStyle = milk
  g.globalAlpha = 0.35
  g.lineWidth = 5
  g.stroke(new Path2D(leaf))
  g.globalAlpha = 1
  g.fillStyle = milk
  g.fill(new Path2D(leaf))
  g.strokeStyle = base
  g.lineWidth = 1.9
  g.lineCap = 'round'
  g.stroke(new Path2D(veins))
}

function makeCanvas(size: number) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  return c
}

function woodTexture() {
  const c = makeCanvas(512)
  const g = c.getContext('2d')!
  g.fillStyle = '#9a6538'
  g.fillRect(0, 0, 512, 512)
  for (let n = 0; n < 90; n++) {
    const y = (n * 512) / 90
    g.strokeStyle = n % 3 ? 'rgba(80,45,20,.22)' : 'rgba(220,165,105,.22)'
    g.lineWidth = 1 + (n % 4)
    g.beginPath()
    g.moveTo(0, y)
    g.bezierCurveTo(170, y + Math.sin(n) * 14, 340, y - Math.cos(n * 1.7) * 16, 512, y + Math.sin(n * 0.6) * 8)
    g.stroke()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function shadowTexture() {
  const c = makeCanvas(256)
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(128, 128, 60, 128, 128, 128)
  r.addColorStop(0, 'rgba(42,26,17,.5)')
  r.addColorStop(1, 'rgba(42,26,17,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

function Model({ colors, still }: { colors: Colors; still: boolean }) {
  const group = useRef<THREE.Group>(null)
  const cup = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const turn = useRef({ t: 1, next: colors })
  const invalidate = useThree((s) => s.invalidate)

  const { cupGeo, latte, latteCanvas, wood, shadow } = useMemo(() => {
    const outline = [[0, 0], [0.62, 0], [0.7, 0.04], [0.8, 0.3], [0.91, 0.75], [0.98, 1.2], [1, 1.27], [0.97, 1.3], [0.93, 1.27], [0.9, 1.1], [0.84, 0.75], [0.74, 0.3], [0.6, 0.12], [0, 0.12]]
    const latteCanvas = makeCanvas(1024)
    paintLatte(latteCanvas, colors)
    const latte = new THREE.CanvasTexture(latteCanvas)
    latte.colorSpace = THREE.SRGBColorSpace
    latte.anisotropy = 8
    return {
      cupGeo: new THREE.LatheGeometry(outline.map(([x, y]) => new THREE.Vector2(x, y)), 72),
      latte, latteCanvas, wood: woodTexture(), shadow: shadowTexture(),
    }
    // The first colours only; later changes repaint the same canvas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => () => { cupGeo.dispose(); latte.dispose(); wood.dispose(); shadow.dispose() }, [cupGeo, latte, wood, shadow])

  useEffect(() => {
    if (still) {
      paintLatte(latteCanvas, colors)
      latte.needsUpdate = true
      invalidate()
    } else turn.current = { t: 0, next: colors }
  }, [colors, still, latte, latteCanvas, invalidate])

  useEffect(() => {
    if (still) return
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [still])

  useFrame((state, dt) => {
    if (still || !group.current || !cup.current) return
    const d = Math.min(dt, 0.05)
    const g = group.current
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -pointer.current.x * 0.12, 4, d)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.1, 4, d)
    g.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.04
    const s = turn.current
    if (s.t < 1) {
      const before = s.t
      s.t = Math.min(1, s.t + d / 0.9)
      if (before < 0.4 && s.t >= 0.4) {
        paintLatte(latteCanvas, s.next)
        latte.needsUpdate = true
      }
      const e = 1 - Math.pow(1 - s.t, 3)
      cup.current.rotation.y = e * Math.PI * 2 - 0.35
      cup.current.position.y = Math.sin(s.t * Math.PI) * 0.28
    }
  })

  return (
    <group ref={group}>
      <mesh rotation-x={-Math.PI / 2} position={[0.22, -0.14, 0.2]}>
        <planeGeometry args={[4.1, 4.1]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      <mesh position-y={-0.06}>
        <cylinderGeometry args={[1.78, 1.7, 0.13, 72]} />
        <meshStandardMaterial map={wood} roughness={0.65} />
      </mesh>
      <mesh position-y={0.02} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.71, 0.065, 12, 80]} />
        <meshStandardMaterial color="#86552c" roughness={0.6} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0.16, 0.012, 0.1]} scale={0.56}>
        <planeGeometry args={[4, 4]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      <group ref={cup} rotation-y={-0.35}>
        <mesh geometry={cupGeo}>
          <meshStandardMaterial color="#f1e8da" roughness={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={1.13}>
          <circleGeometry args={[0.9, 72]} />
          <meshStandardMaterial map={latte} roughness={0.55} />
        </mesh>
      </group>
    </group>
  )
}

export default function Cup3D({ colors, active, still, onReady }: { colors: Colors; active: boolean; still: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.75]}
      frameloop={!active ? 'never' : still ? 'demand' : 'always'}
      camera={{ position: [0, 5.6, 4.3], fov: 43 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      onCreated={({ camera }) => { camera.lookAt(0, 0.3, 0); onReady() }}
      style={{ pointerEvents: 'none' }}
    >
      <hemisphereLight args={['#ffffff', '#c9a679', 1.9]} />
      <directionalLight position={[-4, 6, 2.5]} intensity={2.3} color="#fff3dd" />
      <Model colors={colors} still={still} />
    </Canvas>
  )
}
