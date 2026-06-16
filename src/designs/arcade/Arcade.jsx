import { useState } from 'react'
import { useProposal } from '../../useProposal.js'
import Hearts from '../../shared/Hearts.jsx'
import Answer from '../../shared/Answer.jsx'

// Retro arcade — "Player 2 wants to join". Press START to play.
export default function Arcade() {
  const [stage, setStage] = useState('title') // title → question → win
  const { herName: HER_NAME, myName: MY_NAME, question: THE_QUESTION, ix } = useProposal('slide')

  return (
    <div className="theme-arcade">
      <Hearts active={stage === 'win'} />

      {stage === 'title' && (
        <section className="a-screen">
          <p className="a-small blink">★ insert heart to continue ★</p>
          <h1 className="a-title">LOVE QUEST</h1>
          <p className="a-sub">a two-player game</p>
          <div className="a-p2">
            <span className="a-sprite">🧑‍❤️‍🧑</span>
            <p className="a-small">PLAYER 2 WANTS TO JOIN</p>
          </div>
          <button className="a-btn blink-slow" onClick={() => setStage('question')}>
            ▶ PRESS START
          </button>
        </section>
      )}

      {stage === 'question' && (
        <section className="a-screen">
          <p className="a-small">FINAL LEVEL · {HER_NAME.toUpperCase()}</p>
          <div className="a-heartpix">❤</div>
          <h1 className="a-question">{THE_QUESTION}</h1>
          <div className="a-answers">
            <Answer
              ix={ix}
              onYes={() => setStage('win')}
              yesLabel="▶ YES"
              classes={{ yes: 'a-yes', no: 'a-no' }}
            />
          </div>
          <p className="a-small dim">choose wisely, player two</p>
        </section>
      )}

      {stage === 'win' && (
        <section className="a-screen">
          <h1 className="a-win blink-slow">YOU WIN!</h1>
          <p className="a-sub">★ ★ ★ ★ ★</p>
          <p className="a-small">PLAYER 1 + PLAYER 2 = ∞</p>
          <p className="a-small">NEW HIGH SCORE: FOREVER</p>
          <p className="a-sign">— {MY_NAME.toUpperCase()}</p>
        </section>
      )}
    </div>
  )
}
