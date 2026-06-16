import { useMemo, useState } from 'react'
import { DESIGNS, findDesign } from './designs/index.js'
import { INTERACTIONS } from './shared/interactions/index.js'
import { buildShareUrl, navigate } from './router.js'
import { HER_NAME, MY_NAME, THE_QUESTION } from './config.js'

// Link creator — type the details, pick a design + interaction, copy a link.
// Everything is encoded into the URL, so no backend is needed.
export default function Create() {
  const [her, setHer] = useState('')
  const [me, setMe] = useState('')
  const [q, setQ] = useState(THE_QUESTION)
  const [design, setDesign] = useState(DESIGNS[0].route)
  // null = "use this design's signature interaction"; otherwise an override.
  const [ix, setIx] = useState(null)
  const [copied, setCopied] = useState(false)

  const designDefaultIx = findDesign(design)?.defaultIx
  const effectiveIx = ix || designDefaultIx

  // Switching design resets the interaction back to that design's signature.
  const pickDesign = (route) => {
    setDesign(route)
    setIx(null)
  }

  // Only include params the user actually filled in (keeps the link short).
  // ix is only added when it differs from the design's default.
  const params = useMemo(() => {
    const p = {}
    if (her.trim()) p.her = her.trim()
    if (me.trim()) p.me = me.trim()
    if (q.trim() && q.trim() !== THE_QUESTION) p.q = q.trim()
    if (ix && ix !== designDefaultIx) p.ix = ix
    return p
  }, [her, me, q, ix, designDefaultIx])

  const url = useMemo(() => buildShareUrl(design, params), [design, params])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Fallback for older mobile browsers without the async clipboard API.
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Sealed 💌 — a question for you', url })
      } catch {
        /* user dismissed the share sheet — nothing to do */
      }
    } else {
      copy()
    }
  }

  return (
    <section className="create">
      <header className="cr-head">
        <p className="cr-kicker">🔗 craft your link</p>
        <h1 className="cr-title">Make it personal</h1>
        <p className="cr-sub">
          Fill these in, pick a style, then copy the link and send it to her.
          When she opens it, her name is already there.
        </p>
      </header>

      <label className="cr-field">
        <span className="cr-label">Her name</span>
        <input
          className="cr-input"
          value={her}
          onChange={(e) => setHer(e.target.value)}
          placeholder={HER_NAME}
          autoComplete="off"
        />
      </label>

      <label className="cr-field">
        <span className="cr-label">Your name</span>
        <input
          className="cr-input"
          value={me}
          onChange={(e) => setMe(e.target.value)}
          placeholder={MY_NAME}
          autoComplete="off"
        />
      </label>

      <label className="cr-field">
        <span className="cr-label">The question</span>
        <input
          className="cr-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={THE_QUESTION}
        />
      </label>

      <div className="cr-field">
        <span className="cr-label">Style</span>
        <div className="cr-designs">
          {DESIGNS.map((d) => (
            <button
              key={d.route}
              type="button"
              className={`cr-design ${design === d.route ? 'sel' : ''}`}
              style={{ '--accent': d.accent }}
              onClick={() => pickDesign(d.route)}
            >
              <span className="cr-design-emoji">{d.emoji}</span>
              <span className="cr-design-name">{d.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="cr-field">
        <span className="cr-label">“Yes” interaction</span>
        <div className="cr-ix">
          {INTERACTIONS.map((i) => {
            const selected = effectiveIx === i.key
            const isSignature = i.key === designDefaultIx
            return (
              <button
                key={i.key}
                type="button"
                className={`cr-ixchip ${selected ? 'sel' : ''}`}
                onClick={() => setIx(i.key)}
                title={i.desc}
              >
                <span>{i.emoji}</span>
                <span className="cr-ixname">{i.name}</span>
                {isSignature && <span className="cr-ixstar">★</span>}
              </button>
            )
          })}
        </div>
        <p className="cr-hint">★ = this style’s signature interaction</p>
      </div>

      <div className="cr-out">
        <span className="cr-label">Your shareable link</span>
        <div className="cr-url" title={url}>{url}</div>
        <div className="cr-actions">
          <button className="cr-btn cr-primary" onClick={copy}>
            {copied ? 'Copied! ✓' : 'Copy link'}
          </button>
          <button className="cr-btn" onClick={share}>Share…</button>
          <button
            className="cr-btn cr-ghost"
            onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
          >
            Preview ↗
          </button>
        </div>
      </div>

      <button className="cr-back" onClick={() => navigate('home')}>← back to gallery</button>
    </section>
  )
}
