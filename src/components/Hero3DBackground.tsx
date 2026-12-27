import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function Hero3DBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglFailed(true)
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 1.4, 7.6)
    camera.lookAt(0, 0, 0)

    const accentColor = new THREE.Color('#C6FF3D')
    const secondaryColor = new THREE.Color('#5B4BFF')

    // 1. Undulating 3D Dot-Matrix Wave Horizon
    const cols = 46
    const rows = 26
    const waveCount = cols * rows
    const wavePositions = new Float32Array(waveCount * 3)
    const waveColors = new Float32Array(waveCount * 3)
    const baseXZ: { x: number; z: number }[] = []

    const spacingX = 0.38
    const spacingZ = 0.38
    const offsetX = ((cols - 1) * spacingX) / 2
    const offsetZ = ((rows - 1) * spacingZ) / 2
    const tempColor = new THREE.Color()

    let ptr = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacingX - offsetX
        const z = r * spacingZ - offsetZ
        wavePositions[ptr * 3] = x
        wavePositions[ptr * 3 + 1] = -2.2
        wavePositions[ptr * 3 + 2] = z

        const t = c / (cols - 1)
        tempColor.copy(secondaryColor).lerp(accentColor, t)
        waveColors[ptr * 3] = tempColor.r
        waveColors[ptr * 3 + 1] = tempColor.g
        waveColors[ptr * 3 + 2] = tempColor.b

        baseXZ.push({ x, z })
        ptr++
      }
    }

    const waveGeo = new THREE.BufferGeometry()
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3))
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3))

    const waveMat = new THREE.PointsMaterial({
      size: 0.052,
      vertexColors: true,
      transparent: true,
      opacity: 0.56,
      sizeAttenuation: true,
      depthWrite: false,
    })

    const wavePoints = new THREE.Points(waveGeo, waveMat)
    wavePoints.position.set(0, -0.7, -0.8)
    wavePoints.rotation.x = 0.14
    scene.add(wavePoints)

    // 2. Subtle Floating 3D Wireframe Geometric Cluster (on right side on desktop)
    const cluster = new THREE.Group()
    scene.add(cluster)

    const disposables: { dispose: () => void }[] = [waveGeo, waveMat]

    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1)
    const icoEdgeGeo = new THREE.EdgesGeometry(icoGeo)
    const icoEdgeMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.42,
    })
    const icoWire = new THREE.LineSegments(icoEdgeGeo, icoEdgeMat)
    cluster.add(icoWire)
    disposables.push(icoGeo, icoEdgeGeo, icoEdgeMat)

    const innerGeo = new THREE.OctahedronGeometry(0.85, 0)
    const innerEdgeGeo = new THREE.EdgesGeometry(innerGeo)
    const innerEdgeMat = new THREE.LineBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: 0.68,
    })
    const innerWire = new THREE.LineSegments(innerEdgeGeo, innerEdgeMat)
    cluster.add(innerWire)
    disposables.push(innerGeo, innerEdgeGeo, innerEdgeMat)

    const ringGeo = new THREE.TorusGeometry(2.15, 0.014, 16, 120)
    const ringMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.35,
    })
    const ring1 = new THREE.Mesh(ringGeo, ringMat)
    ring1.rotation.set(Math.PI * 0.4, 0.25, 0)
    cluster.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(2.48, 0.012, 16, 120)
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: 0.4,
    })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.38, 0)
    cluster.add(ring2)

    const nodeGeo = new THREE.SphereGeometry(0.065, 16, 16)
    const nodeMat1 = new THREE.MeshBasicMaterial({ color: accentColor })
    const nodeMat2 = new THREE.MeshBasicMaterial({ color: secondaryColor })
    const node1 = new THREE.Mesh(nodeGeo, nodeMat1)
    const node2 = new THREE.Mesh(nodeGeo, nodeMat2)
    node1.position.set(2.15, 0, 0)
    node2.position.set(-2.48, 0, 0)
    ring1.add(node1)
    ring2.add(node2)
    disposables.push(ringGeo, ringMat, ringGeo2, ringMat2, nodeGeo, nodeMat1, nodeMat2)

    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      cluster.position.set(w >= 1024 ? 2.55 : 0, w >= 1024 ? 0.3 : 0.4, -0.5)
      cluster.scale.setScalar(w >= 1024 ? 0.96 : 0.72)
    }

    onResize()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = prefersReduced ? 0.4 : clock.getElapsedTime()

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.05
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.05

      // Update wave horizon
      const posAttr = waveGeo.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < waveCount; i++) {
        const { x, z } = baseXZ[i]
        const waveY =
          Math.sin(x * 0.55 + t * 0.95) * 0.3 +
          Math.cos(z * 0.68 - t * 0.75) * 0.24
        const dx = x - pointer.smoothX * 4.2
        const dz = z + pointer.smoothY * 2.8
        const ripple = Math.exp(-Math.sqrt(dx * dx + dz * dz) * 0.45) * 0.45
        posAttr.setY(i, waveY + ripple - 1.55)
      }
      posAttr.needsUpdate = true

      // Gently rotate 3D geometric cluster
      icoWire.rotation.y = t * 0.16 + pointer.smoothX * 0.35
      icoWire.rotation.x = t * 0.09 - pointer.smoothY * 0.22
      innerWire.rotation.y = -t * 0.28
      innerWire.rotation.z = t * 0.18
      ring1.rotation.z = t * 0.2
      ring2.rotation.z = -t * 0.15

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (webglFailed) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-[10%] top-[20%] h-80 w-80 rounded-full bg-[var(--secondary)] opacity-20 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[8%] h-72 w-72 rounded-full bg-[var(--accent)] opacity-15 blur-[110px]" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
