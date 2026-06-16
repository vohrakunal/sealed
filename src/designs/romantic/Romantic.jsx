import { useState } from 'react'
import { useProposal } from '../../useProposal.js'
import Hearts from '../../shared/Hearts.jsx'
import Answer from '../../shared/Answer.jsx'

// Romantic & dreamy — a sealed letter that opens into the question.
export default function Romantic() {
  const [stage, setStage] = useState('letter') // letter → question → yes
  const { herName: HER_NAME, myName: MY_NAME, question: THE_QUESTION, ix } = useProposal('hold')

  return (
    <div className="theme-romantic">
      <Hearts active={stage === 'yes'} variant="soft" />

      {stage === 'letter' && (
        <section className="r-card">
          <div className="r-envelope" onClick={() => setStage('question')}>
            <div className="r-seal">💌</div>
          </div>
          <p className="r-hint">A little note for you — tap to open</p>
        </section>
      )}

      {stage === 'question' && (
        <section className="r-card r-letter">
          <p className="r-flourish">~ ❀ ~</p>
          <p className="r-dear">Dear {HER_NAME},</p>
          <p className="r-body">
            Of all the ordinary days, the best ones are simply the ones with you in them.
          </p>
          <h1 className="r-question">{THE_QUESTION}</h1>
          <div className="r-answers r-answers-hold">
            <Answer
              ix={ix}
              onYes={() => setStage('yes')}
              yesLabel="Yes, always 🤍"
              classes={{ yes: 'r-yes', no: 'r-no' }}
            />
          </div>
        </section>
      )}

      {stage === 'yes' && (
        <section className="r-card r-yescard">
          <p className="r-bigheart">💞</p>
          <h1 className="r-yestitle">Forever it is.</h1>
          <p className="r-body">
            You just made the whole world a little softer. I can't wait for every day after this one.
          </p>
          <p className="r-sign">with all my heart, {MY_NAME}</p>
        </section>
      )}
    </div>
  )
}
