import { findInteraction, INTERACTIONS } from './interactions/index.js'

// One drop-in for any design's "how do you say yes?" moment.
// Pass an interaction `kind` (key) and it renders the right component,
// wiring onYes consistently. For "no-only" interactions (which render just
// a teasing No), it also supplies a themed Yes button so the design stays
// complete no matter which interaction is chosen.
//
// Props:
//   ix       interaction key (falls back to the first interaction)
//   onYes    called when she accepts
//   yesLabel label for the Yes button / yes-style interactions
//   classes  { yes, no } theme class names to keep each design's look
export default function Answer({ ix, onYes, yesLabel = 'Yes', classes = {} }) {
  const entry = findInteraction(ix) || INTERACTIONS[0]
  const { Component, kind } = entry

  if (kind === 'no-only') {
    // Design supplies a Yes; the interaction is the teasing No beside it.
    return (
      <div className="ans-row">
        <button className={`ans-yes ${classes.yes || ''}`} onClick={onYes}>
          {yesLabel}
        </button>
        <Component className={classes.no || ''} />
      </div>
    )
  }

  // yes / yesonly interactions render their own controls.
  return (
    <Component
      onYes={onYes}
      onNo={() => {}}
      yesLabel={yesLabel}
      label={yesLabel}
      className={`ans-self ${classes.self || ''}`}
    />
  )
}
