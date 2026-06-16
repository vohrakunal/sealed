import { useState } from 'react'

// Playful idea: every time she taps "No", another "Yes" button appears —
// and the "No" shrinks. The universe keeps voting yes. Tap any Yes to accept.
export default function MultiplyingYes({ onYes, yesLabel = 'Yes 💖', className = '' }) {
  const [yesCount, setYesCount] = useState(1)
  const [noTaps, setNoTaps] = useState(0)

  const exhausted = noTaps >= 6
  const noScale = Math.max(1 - noTaps * 0.13, 0.4)

  return (
    <div className={`my-wrap ${className}`}>
      <div className="my-yeses">
        {Array.from({ length: yesCount }).map((_, i) => (
          <button key={i} className="my-yes" onClick={onYes}>
            {yesLabel}
          </button>
        ))}
      </div>

      {!exhausted && (
        <button
          className="my-no"
          style={{ transform: `scale(${noScale})` }}
          onClick={() => {
            setYesCount((c) => c + 1)
            setNoTaps((n) => n + 1)
          }}
        >
          {noTaps === 0 ? 'No' : 'No… really?'}
        </button>
      )}
      {exhausted && <p className="my-note">…the Yeses have spoken 😊</p>}
    </div>
  )
}
