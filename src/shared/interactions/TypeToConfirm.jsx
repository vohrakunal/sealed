import { useState } from 'react'

// ⌨️ She types the magic word; each correct letter bursts a tiny heart.
// Finishing the word confirms.
export default function TypeToConfirm({ onYes, word = 'yes', className = '' }) {
  const [value, setValue] = useState('')
  const [bursts, setBursts] = useState([]) // {id, char}
  const target = word.toLowerCase()

  const handle = (e) => {
    const next = e.target.value
    // Burst a heart whenever a new correct letter is added.
    if (
      next.length > value.length &&
      next.length <= target.length &&
      next[next.length - 1].toLowerCase() === target[next.length - 1]
    ) {
      const id = `${next.length}-${next}`
      setBursts((b) => [...b, { id, i: next.length }])
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 900)
    }
    setValue(next)
    if (next.toLowerCase() === target) {
      setTimeout(onYes, 350)
    }
  }

  const done = value.toLowerCase() === target

  return (
    <div className={`type-wrap ${className}`}>
      <div className="type-prompt">
        type <strong>“{word}”</strong> to say yes
      </div>
      <div className="type-field">
        <input
          className="type-input"
          value={value}
          onChange={handle}
          placeholder={word}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          aria-label={`type ${word}`}
        />
        {bursts.map((b) => (
          <span key={b.id} className="type-burst" style={{ left: `${b.i * 18}px` }}>
            ❤️
          </span>
        ))}
      </div>
      {done && <p className="type-done">💞</p>}
    </div>
  )
}
