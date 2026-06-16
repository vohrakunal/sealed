// The payoff. Warm, brief, and signed off like a successful deploy.
export default function Celebration({ herName, myName }) {
  return (
    <section className="card celebration" aria-label="she said yes">
      <p className="big-emoji">🎉</p>
      <h1 className="celebration-title">She said yes.</h1>
      <p className="celebration-line">
        Merged <code>{myName}</code> ↔ <code>{herName}</code> · <span className="ok">deploy successful ✓</span>
      </p>
      <p className="celebration-soft">
        Best decision in either of our commit histories. ❤️
      </p>
      <p className="signoff">— {myName}</p>
    </section>
  )
}
