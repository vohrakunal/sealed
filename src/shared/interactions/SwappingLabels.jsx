import { useState } from 'react'

// 🔀 Two buttons. Tap "No" and the labels silently swap — so the button you
// just reached for is now "Yes". Keep chasing it and it keeps slipping.
export default function SwappingLabels({ onYes, yesLabel = 'Yes', noLabel = 'No', className = '' }) {
  // swapped=false → left is Yes; swapped=true → left is No.
  const [swapped, setSwapped] = useState(false)

  const left = swapped ? noLabel : yesLabel
  const right = swapped ? yesLabel : noLabel
  const leftIsYes = !swapped

  const press = (isYes) => {
    if (isYes) onYes()
    else setSwapped((s) => !s) // tapped No → swap them
  }

  return (
    <div className={`swap-wrap ${className}`}>
      <button
        className={`swap-btn ${leftIsYes ? 'is-yes' : 'is-no'}`}
        onClick={() => press(leftIsYes)}
      >
        {left}
      </button>
      <button
        className={`swap-btn ${!leftIsYes ? 'is-yes' : 'is-no'}`}
        onClick={() => press(!leftIsYes)}
      >
        {right}
      </button>
    </div>
  )
}
