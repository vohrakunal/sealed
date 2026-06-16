import { useEffect, useState } from 'react'

// 🎤 "No" is real — for 3 seconds. A ticking timer counts down; when it hits
// zero the No locks out and the moment belongs to Yes.
export default function CountdownNo({ onYes, onNo, seconds = 3, className = '' }) {
  const [left, setLeft] = useState(seconds)
  const locked = left <= 0

  useEffect(() => {
    if (locked) return
    const id = setTimeout(() => setLeft((n) => n - 1), 1000)
    return () => clearTimeout(id)
  }, [left, locked])

  return (
    <div className={`cd-wrap ${className}`}>
      <button className="cd-yes" onClick={onYes}>Yes 💍</button>

      {!locked ? (
        <button className="cd-no" onClick={() => onNo?.()}>
          No <span className="cd-timer">({left})</span>
        </button>
      ) : (
        <button className="cd-no locked" disabled>too late 💍</button>
      )}
    </div>
  )
}
