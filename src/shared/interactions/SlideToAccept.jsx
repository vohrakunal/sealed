import { useEffect, useRef, useState } from 'react'

// 🎚️ iPhone-style "slide to say yes" — drag the knob to the end to confirm.
export default function SlideToAccept({ onYes, label = 'slide to say yes', className = '' }) {
  const track = useRef(null)
  const [x, setX] = useState(0)        // knob offset in px
  const [maxX, setMaxX] = useState(0)
  const [done, setDone] = useState(false)
  const dragging = useRef(false)

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      setMaxX(track.current.offsetWidth - 56) // knob is 56px wide
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const moveTo = (clientX) => {
    if (!dragging.current || done || !track.current) return
    const r = track.current.getBoundingClientRect()
    const next = Math.max(0, Math.min(maxX, clientX - r.left - 28))
    setX(next)
    if (next >= maxX - 4) {
      setDone(true)
      dragging.current = false
      setTimeout(onYes, 280)
    }
  }

  const start = () => { if (!done) dragging.current = true }
  const end = () => {
    dragging.current = false
    if (!done) setX(0) // snap back if released early
  }

  return (
    <div
      className={`slide-track ${done ? 'done' : ''} ${className}`}
      ref={track}
      onMouseMove={(e) => moveTo(e.clientX)}
      onMouseUp={end}
      onMouseLeave={end}
      onTouchMove={(e) => moveTo(e.touches[0].clientX)}
      onTouchEnd={end}
    >
      <span className="slide-fill" style={{ width: `${x + 56}px` }} />
      <span className="slide-label">{done ? 'yes 💍' : label}</span>
      <button
        className="slide-knob"
        style={{ transform: `translateX(${x}px)` }}
        onMouseDown={start}
        onTouchStart={start}
        aria-label="slide to accept"
      >
        {done ? '💖' : '›'}
      </button>
    </div>
  )
}
