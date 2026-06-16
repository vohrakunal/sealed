import { useRef, useState } from 'react'

// 🫥 The "No" fades toward fully transparent as the finger/cursor approaches.
// It's still there — just quietly impossible to commit to.
export default function InvisibleNo({ label = 'No', className = '' }) {
  const ref = useRef(null)
  const [opacity, setOpacity] = useState(1)

  const react = (clientX, clientY) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dist = Math.hypot(clientX - cx, clientY - cy)
    // Within ~160px it starts vanishing; on top of it, it's gone.
    const next = Math.max(0, Math.min(1, (dist - 30) / 160))
    setOpacity(next)
  }

  return (
    <button
      ref={ref}
      className={`inv-no ${className}`}
      style={{ opacity, pointerEvents: opacity < 0.15 ? 'none' : 'auto' }}
      onMouseMove={(e) => react(e.clientX, e.clientY)}
      onMouseLeave={() => setOpacity(1)}
      onTouchMove={(e) => {
        const t = e.touches[0]
        react(t.clientX, t.clientY)
      }}
      onTouchEnd={() => setOpacity(1)}
    >
      {label}
    </button>
  )
}
