import { useEffect, useRef } from 'react'

export default function HeroAntigravityMesh() {
  const spotlightRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const container = containerRef.current
    const spotlight = spotlightRef.current
    if (!container || !spotlight) return

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height
      if (!inside) {
        spotlight.style.opacity = '0'
        return
      }
      spotlight.style.opacity = '1'
      spotlight.style.transform = `translate3d(${x - 240}px, ${y - 240}px, 0)`
    }

    const onPointerLeave = () => {
      spotlight.style.opacity = '0'
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('pointerleave', onPointerLeave, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Subtle architectural pixel dot grid faded cleanly out from the hero headline */}
      <div className="hero-dot-matrix absolute inset-0" />

      {/* Rotating conic flame aurora mesh */}
      <div className="hero-mesh-sweep" />

      {/* Liquid orange-red gradient clouds on pure obsidian ground */}
      <div className="hero-mesh-orb hero-mesh-orb-left" />
      <div className="hero-mesh-orb hero-mesh-orb-right" />
      <div className="hero-mesh-orb hero-mesh-orb-center" />

      {/* Interactive pointer-reactive warm ember aura */}
      <div
        ref={spotlightRef}
        className="hero-mesh-pointer"
        style={{ opacity: 0 }}
      />

      {/* Crisp black vignette scrim behind headline so typography holds high contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 44% at 50% 30%, rgba(0,0,0,0.74) 0%, rgba(0,0,0,0.18) 65%, transparent 100%)'
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/70 to-transparent" />
    </div>
  )
}
