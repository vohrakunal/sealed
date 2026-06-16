// A playful pull-request card. Keeps the copy light — lets the moment do the talking.
export default function PullRequest({ onReview, herName, myName }) {
  const HER_NAME = herName
  const MY_NAME = myName
  return (
    <section className="card pr" aria-label="pull request">
      <div className="pr-head">
        <span className="pr-badge">Open</span>
        <span className="pr-meta">#1 · opened just now by {MY_NAME.toLowerCase()}</span>
      </div>

      <h1 className="pr-title">
        Merge <code>{MY_NAME}</code> into <code>{HER_NAME}</code>
      </h1>

      <ul className="pr-changes">
        <li><span className="add">+</span> forever together</li>
        <li><span className="add">+</span> someone in your corner, always</li>
        <li><span className="del">−</span> facing the big stuff alone</li>
      </ul>

      <p className="pr-note">
        1 commit · 0 conflicts · ready to merge
      </p>

      <button className="btn btn-primary" onClick={onReview}>
        Review changes →
      </button>
    </section>
  )
}
