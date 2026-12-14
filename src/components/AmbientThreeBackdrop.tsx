import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Single restrained, lightweight Three.js atmospheric backdrop mounted once at app root.
 * Provides subtle kinetic depth without competing with editorial diagram illustrations.
 */
export function AmbientThreeBackdrop() {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = hostRef.current
    if (!container) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.z = 11

    const root = new THREE.Group()
    scene.add(root)

    // Delicate architectural wire rings
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xb091ff,
      transparent: true,
      opacity: 0.24,
      wireframe: true,
    })
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x661acc,
      transparent: true,
      opacity: 0.14,
      wireframe: true,
    })

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.06, 8, 56), ringMat1)
    ringA.position.set(-4.6, 2.2, -3.5)
    ringA.rotation.set(0.7, 0.4, 0.2)

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.05, 8, 48), ringMat2)
    ringB.position.set(5.2, -2.4, -4)
    ringB.rotation.set(-0.5, 0.8, -0.3)

    root.add(ringA, ringB)

    // Sparse floating geometric micro-nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 0)
    const nodeMatA = new THREE.MeshBasicMaterial({
      color: 0x661acc,
      transparent: true,
      opacity: 0.18,
    })
    const nodeMatB = new THREE.MeshBasicMaterial({
      color: 0xb091ff,
      transparent: true,
      opacity: 0.26,
    })

    const nodes: { mesh: THREE.Mesh; baseX: number; baseY: number; phase: number; speed: number }[] = []
    const coords: [number, number, number][] = [
      [-6.2, 3.1, -2.2],
      [-5.1, -2.8, -1.8],
      [-2.8, 3.9, -3.0],
      [2.6, 3.6, -2.8],
      [5.9, 2.4, -2.1],
      [6.4, -1.1, -2.5],
      [3.1, -3.6, -2.9],
      [-1.4, -3.5, -3.2],
      [0.4, 4.2, -3.4],
      [-6.8, 0.2, -3.0],
    ]

    coords.forEach(([x, y, z], i) => {
      const m = new THREE.Mesh(nodeGeo, i % 2 === 0 ? nodeMatA : nodeMatB)
      m.position.set(x, y, z)
      root.add(m)
      nodes.push({
        mesh: m,
        baseX: x,
        baseY: y,
        phase: i * 0.9,
        speed: 0.35 + (i % 3) * 0.12,
      })
    })

    let targetX = 0
    let targetY = 0
    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.55
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.4
    }

    const onResize = () => {
      if (!renderer) return
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const start = performance.now()
    const renderFrame = () => {
      const t = prefersReducedMotion ? 0 : (performance.now() - start) * 0.001
      ringA.rotation.z = t * 0.08
      ringB.rotation.z = -t * 0.06
      nodes.forEach((n) => {
        n.mesh.position.y = n.baseY + Math.sin(t * n.speed + n.phase) * 0.35
        n.mesh.rotation.y = t * 0.4 + n.phase
        n.mesh.rotation.x = t * 0.25
      })
      root.position.x += (-targetX - root.position.x) * 0.04
      root.position.y += (targetY - root.position.y) * 0.04
      renderer?.render(scene, camera)
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }
    renderFrame()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      ringA.geometry.dispose()
      ringB.geometry.dispose()
      nodeGeo.dispose()
      ringMat1.dispose()
      ringMat2.dispose()
      nodeMatA.dispose()
      nodeMatB.dispose()
      renderer?.dispose()
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={hostRef} className="ambient-three-backdrop" aria-hidden="true" />
}
