import { useState } from 'react'

// A "No" button that politely runs away — on hover, click, and touch.
// Mobile-safe: real phones have no hover, so it also dodges on touchstart.
const LABELS = [
  'No',
  'No?',
  'You sure?',
  'Think again 😅',
  'Catch me first',
  'Hmm, really? 🙂',
  'Be honest…',
]

export default function ShyNo({ className = '' }) {
  const [dodges, setDodges] = useState(0)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const flee = () => {
    setOffset({
      x: Math.round((Math.random() - 0.5) * 220),
      y: Math.round((Math.random() - 0.5) * 170),
    })
    setDodges((d) => Math.min(d + 1, LABELS.length - 1))
  }

  const scale = Math.max(1 - dodges * 0.1, 0.55)

  return (
    <button
      className={`shy-no ${className}`}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
      onMouseEnter={flee}
      onClick={flee}
      onTouchStart={(e) => {
        e.preventDefault()
        flee()
      }}
    >
      {LABELS[dodges]}
    </button>
  )
}
