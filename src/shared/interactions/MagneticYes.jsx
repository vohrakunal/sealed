import { useRef, useState } from 'react'

// 🧲 The "Yes" button gently drifts toward the finger/cursor — it wants to be
// pressed. Bounded pull so it never runs off-screen.
export default function MagneticYes({ onYes, label = 'Yes', className = '' }) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const pull = (clientX, clientY) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    // Move a fraction of the way toward the pointer, capped.
    const dx = (clientX - cx) * 0.4
    const dy = (clientY - cy) * 0.4
    const cap = 60
    setOffset({
      x: Math.max(-cap, Math.min(cap, offset.x + dx)),
      y: Math.max(-cap, Math.min(cap, offset.y + dy)),
    })
  }

  return (
    <button
      ref={ref}
      className={`mag-yes ${className}`}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onMouseMove={(e) => pull(e.clientX, e.clientY)}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onTouchMove={(e) => {
        const t = e.touches[0]
        pull(t.clientX, t.clientY)
      }}
      onClick={onYes}
    >
      {label}
    </button>
  )
}
