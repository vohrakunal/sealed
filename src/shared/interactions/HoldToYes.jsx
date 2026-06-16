import { useEffect, useRef, useState } from 'react'

// Playful idea: "Press & hold to say yes" — a little ring of commitment that
// fills over ~1.4s. Building the moment of suspense makes the payoff land.
// Works with both touch and mouse; releasing early just resets the fill.
export default function HoldToYes({ onYes, label = 'Hold to say yes', className = '' }) {
  const [progress, setProgress] = useState(0)
  const raf = useRef(0)
  const start = useRef(0)
  const holding = useRef(false)
  const DURATION = 1400

  const tick = (now) => {
    if (!holding.current) return
    if (!start.current) start.current = now
    const pct = Math.min((now - start.current) / DURATION, 1)
    setProgress(pct)
    if (pct >= 1) {
      holding.current = false
      onYes()
      return
    }
    raf.current = requestAnimationFrame(tick)
  }

  const begin = (e) => {
    e.preventDefault()
    holding.current = true
    start.current = 0
    raf.current = requestAnimationFrame(tick)
  }

  const end = () => {
    holding.current = false
    cancelAnimationFrame(raf.current)
    setProgress(0)
  }

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return (
    <button
      className={`hold-yes ${className}`}
      style={{ '--p': progress }}
      onMouseDown={begin}
      onMouseUp={end}
      onMouseLeave={end}
      onTouchStart={begin}
      onTouchEnd={end}
    >
      <span className="hold-fill" />
      <span className="hold-label">
        {progress > 0 && progress < 1 ? 'Keep holding…' : label}
      </span>
    </button>
  )
}
