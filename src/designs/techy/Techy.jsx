import { useState } from 'react'
import { useProposal } from '../../useProposal.js'
import Hearts from '../../shared/Hearts.jsx'
import Terminal from './Terminal.jsx'
import PullRequest from './PullRequest.jsx'
import TheQuestion from './TheQuestion.jsx'
import Celebration from './Celebration.jsx'

// "Deploy our life together" — a software-engineer's proposal.
// Stages: boot → pull-request → the question → celebration.
export default function Techy() {
  const [stage, setStage] = useState('boot')
  const { herName, myName, question, ix } = useProposal('countdown')

  return (
    <div className="theme-techy">
      <Hearts active={stage === 'yes'} />

      {stage === 'boot' && <Terminal onDone={() => setStage('pr')} />}
      {stage === 'pr' && (
        <PullRequest onReview={() => setStage('question')} herName={herName} myName={myName} />
      )}
      {stage === 'question' && (
        <TheQuestion question={question} onYes={() => setStage('yes')} ix={ix} />
      )}
      {stage === 'yes' && <Celebration herName={herName} myName={myName} />}
    </div>
  )
}
