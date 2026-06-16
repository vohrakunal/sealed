import { DESIGNS } from './designs/index.js'
import { navigate } from './router.js'
import Credit from './shared/Credit.jsx'

// Landing page — pick a proposal style. Each opens at its own URL.
export default function Gallery() {
  return (
    <section className="gallery">
      <header className="g-head">
        <p className="g-kicker">💌 Sealed — sealed with a yes</p>
        <h1 className="g-title">Pick your moment</h1>
        <p className="g-sub">Ask the big question, playfully. Each design lives at its own link — pick the one that feels like you two.</p>
      </header>

      <div className="g-grid">
        {DESIGNS.map((d) => (
          <button
            key={d.route}
            className="g-card"
            style={{ '--accent': d.accent }}
            onClick={() => navigate(d.route)}
          >
            <span className="g-emoji">{d.emoji}</span>
            <span className="g-name">{d.name}</span>
            <span className="g-tag">{d.tagline}</span>
            <span className="g-url">/#/{d.route}</span>
          </button>
        ))}
      </div>

      <button className="g-cta" onClick={() => navigate('create')}>
        🔗 Personalize &amp; create your link →
      </button>

      <button className="g-cta g-cta-2" onClick={() => navigate('interactions')}>
        ✨ Try the playful “yes” interactions →
      </button>

      <p className="g-foot">
        Add her name once on the create page - no code editing needed.
      </p>

      <Credit />
    </section>
  )
}
