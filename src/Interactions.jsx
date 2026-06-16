import { useState } from 'react'
import { INTERACTIONS } from './shared/interactions/index.js'
import { navigate } from './router.js'

// A playground to try every "how do you say yes?" interaction live.
export default function Interactions() {
  const [active, setActive] = useState(null) // interaction key
  const [accepted, setAccepted] = useState(false)
  const [nonce, setNonce] = useState(0) // forces a fresh mount on reset

  const current = INTERACTIONS.find((i) => i.key === active)

  const open = (key) => {
    setActive(key)
    setAccepted(false)
    setNonce((n) => n + 1)
  }

  if (current) {
    const { Component } = current
    return (
      <section className="ix-stage">
        <button className="ix-back" onClick={() => setActive(null)}>← all interactions</button>
        <p className="ix-stage-emoji">{current.emoji}</p>
        <h1 className="ix-stage-name">{current.name}</h1>
        <p className="ix-stage-desc">{current.desc}</p>

        <div className="ix-demo">
          {accepted ? (
            <div className="ix-yay">
              <p className="ix-yay-heart">💞</p>
              <p>She said yes!</p>
              <button className="ix-reset" onClick={() => open(current.key)}>↻ try again</button>
            </div>
          ) : (
            <Component
              key={nonce}
              onYes={() => setAccepted(true)}
              onNo={() => {}}
            />
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="gallery">
      <header className="g-head">
        <p className="g-kicker">✨ ten ways to say yes</p>
        <h1 className="g-title">Pick your interaction</h1>
        <p className="g-sub">Tap any card to try it. These are the “how do you accept?” moments.</p>
      </header>

      <div className="ix-grid">
        {INTERACTIONS.map((i) => (
          <button key={i.key} className="ix-card" onClick={() => open(i.key)}>
            <span className="ix-emoji">{i.emoji}</span>
            <span className="ix-name">{i.name}</span>
            <span className="ix-desc">{i.desc}</span>
          </button>
        ))}
      </div>

      <button className="cr-back" onClick={() => navigate('home')}>← back to gallery</button>
    </section>
  )
}
