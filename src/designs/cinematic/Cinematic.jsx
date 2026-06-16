import { useState } from 'react'
import { useProposal } from '../../useProposal.js'
import Hearts from '../../shared/Hearts.jsx'
import Answer from '../../shared/Answer.jsx'

// Cinematic story — tap through chapters, then the question.
const CHAPTERS = [
  { tag: 'Chapter I', emoji: '🌧️', text: 'There was a day before you. I barely remember it.' },
  { tag: 'Chapter II', emoji: '☕', text: 'Then a thousand small moments — and every one felt like home.' },
  { tag: 'Chapter III', emoji: '🌙', text: 'Somewhere along the way, “me” quietly became “us”.' },
]

export default function Cinematic() {
  const [scene, setScene] = useState(0) // 0..n-1 chapters, n = question, n+1 = yes
  const total = CHAPTERS.length
  const { herName: HER_NAME, myName: MY_NAME, question: THE_QUESTION, ix } = useProposal('type')

  if (scene < total) {
    const ch = CHAPTERS[scene]
    return (
      <div className="theme-cine">
        <section className="c-stage" key={scene}>
          <span className="c-tag">{ch.tag}</span>
          <div className="c-emoji">{ch.emoji}</div>
          <p className="c-text">{ch.text}</p>
          <button className="c-next" onClick={() => setScene(scene + 1)}>
            {scene === total - 1 ? 'One more thing…' : 'Continue'} →
          </button>
          <div className="c-dots">
            {CHAPTERS.map((_, i) => (
              <span key={i} className={`c-dot ${i <= scene ? 'on' : ''}`} />
            ))}
          </div>
        </section>
      </div>
    )
  }

  if (scene === total) {
    return (
      <div className="theme-cine">
        <Hearts active={false} />
        <section className="c-stage c-finale" key="q">
          <div className="c-ring">💍</div>
          <p className="c-tag">{HER_NAME},</p>
          <h1 className="c-question">{THE_QUESTION}</h1>
          <div className="c-answers">
            <Answer
              ix={ix}
              onYes={() => setScene(total + 1)}
              yesLabel="Yes 🤍"
              classes={{ yes: 'c-yes', no: 'c-no' }}
            />
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="theme-cine">
      <Hearts active variant="soft" />
      <section className="c-stage c-finale" key="yes">
        <div className="c-emoji">🎬</div>
        <h1 className="c-question">…and they said yes.</h1>
        <p className="c-text">Roll credits on the best story we'll ever tell.</p>
        <p className="c-sign">— {MY_NAME}</p>
      </section>
    </div>
  )
}
