import Answer from '../../shared/Answer.jsx'

export default function TheQuestion({ question, onYes, ix }) {
  return (
    <section className="card question" aria-label="the question">
      <p className="ring">💍</p>
      <h1 className="question-title">{question}</h1>
      <p className="question-sub">(no pressure… the answer's already in the diff)</p>

      <div className="answers">
        <Answer
          ix={ix}
          onYes={onYes}
          yesLabel="Yes 💖"
          classes={{ yes: 'btn btn-yes', no: 'btn btn-no' }}
        />
      </div>
    </section>
  )
}
