import { useEffect, useRef } from 'react'

const COLORS = ['#db2777', '#f0a8c6', '#b5914a', '#ffffff']
const MIN_DISTANCE = 14   // px of travel before another sparkle is spawned
const LIFETIME = 900      // ms, must match the CSS animation duration

/**
 * Trails a small blinking star behind the cursor. Sparkles are plain DOM
 * nodes rather than React state so a fast mouse never triggers a re-render.
 */
export default function SparkleCursor() {
  const layerRef = useRef(null)

  useEffect(() => {
    // No cursor to trail on touch devices, and respect reduced-motion.
    const fine = window.matchMedia('(pointer: fine)').matches
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || still) return

    const layer = layerRef.current
    if (!layer) return

    let lastX = null
    let lastY = null

    function spawn(x, y) {
      const el = document.createElement('span')
      el.className = 'sparkle'

      const size = 6 + Math.random() * 10
      el.style.left = `${x + (Math.random() * 16 - 8)}px`
      el.style.top = `${y + (Math.random() * 16 - 8)}px`
      el.style.width = `${size}px`
      el.style.height = `${size}px`
      el.style.background = COLORS[(Math.random() * COLORS.length) | 0]
      el.style.setProperty('--spin', `${Math.random() * 180 - 90}deg`)
      el.style.animationDelay = `${Math.random() * 60}ms`

      layer.appendChild(el)
      setTimeout(() => el.remove(), LIFETIME + 100)
    }

    function onMove(e) {
      const { clientX: x, clientY: y } = e
      if (lastX !== null) {
        const dx = x - lastX
        const dy = y - lastY
        if (Math.hypot(dx, dy) < MIN_DISTANCE) return
      }
      lastX = x
      lastY = y
      spawn(x, y)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      layer.replaceChildren()
    }
  }, [])

  return <div className="sparkle-layer" ref={layerRef} aria-hidden="true" />
}
