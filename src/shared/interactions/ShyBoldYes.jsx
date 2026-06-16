import { useState } from 'react'

// 🙈 Yes starts tiny and timid; each time "No" is dodged, Yes grows bolder —
// eventually it's impossible to miss. No shrinks toward nothing.
export default function ShyBoldYes({ onYes, yesLabel = 'yes', className = '' }) {
  const [dodges, setDodges] = useState(0)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const yesScale = 0.7 + Math.min(dodges, 7) * 0.26 // grows up to ~2.5x
  const noScale = Math.max(1 - dodges * 0.12, 0.3)
  const gone = dodges >= 7

  const flee = () => {
    setOffset({
      x: Math.round((Math.random() - 0.5) * 200),
      y: Math.round((Math.random() - 0.5) * 150),
    })
    setDodges((d) => d + 1)
  }

  return (
    <div className={`shyb-wrap ${className}`}>
      <button
        className="shyb-yes"
        style={{ transform: `scale(${yesScale})` }}
        onClick={onYes}
      >
        {yesLabel} {dodges >= 4 ? '💖' : ''}
      </button>
      {!gone && (
        <button
          className="shyb-no"
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${noScale})` }}
          onMouseEnter={flee}
          onClick={flee}
          onTouchStart={(e) => { e.preventDefault(); flee() }}
        >
          no
        </button>
      )}
    </div>
  )
}
