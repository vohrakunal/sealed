import ShyNo from '../ShyNo.jsx'
import MultiplyingYes from './MultiplyingYes.jsx'
import HoldToYes from './HoldToYes.jsx'
import InvisibleNo from './InvisibleNo.jsx'
import SwappingLabels from './SwappingLabels.jsx'
import MagneticYes from './MagneticYes.jsx'
import TypeToConfirm from './TypeToConfirm.jsx'
import SlideToAccept from './SlideToAccept.jsx'
import ShyBoldYes from './ShyBoldYes.jsx'
import CountdownNo from './CountdownNo.jsx'

// All the playful "how do you accept?" interactions, in one registry.
// `kind: 'yesonly'` components only need onYes; the rest pair Yes with a
// teasing No. This list drives the interactions gallery automatically.
export const INTERACTIONS = [
  { key: 'shy-no', emoji: '🏃', name: 'Runaway No', desc: 'No dodges every tap', Component: ShyNo, kind: 'no-only' },
  { key: 'multiply', emoji: '🔁', name: 'Multiplying Yes', desc: 'Every No spawns another Yes', Component: MultiplyingYes, kind: 'yes' },
  { key: 'hold', emoji: '⏳', name: 'Hold to Yes', desc: 'Press & hold to commit', Component: HoldToYes, kind: 'yesonly' },
  { key: 'invisible', emoji: '🫥', name: 'Invisible No', desc: 'No fades as you reach it', Component: InvisibleNo, kind: 'no-only' },
  { key: 'swap', emoji: '🔀', name: 'Swapping Labels', desc: 'Tap No and it becomes Yes', Component: SwappingLabels, kind: 'yes' },
  { key: 'magnetic', emoji: '🧲', name: 'Magnetic Yes', desc: 'Yes drifts toward your finger', Component: MagneticYes, kind: 'yesonly' },
  { key: 'type', emoji: '⌨️', name: 'Type to Confirm', desc: 'Type “yes”, burst hearts', Component: TypeToConfirm, kind: 'yesonly' },
  { key: 'slide', emoji: '🎚️', name: 'Slide to Accept', desc: 'Slide the knob to say yes', Component: SlideToAccept, kind: 'yesonly' },
  { key: 'shybold', emoji: '🙈', name: 'Shy → Bold Yes', desc: 'Yes grows huge, No shrinks away', Component: ShyBoldYes, kind: 'yes' },
  { key: 'countdown', emoji: '🎤', name: 'Countdown No', desc: 'No works for 3 seconds only', Component: CountdownNo, kind: 'yes' },
]

export function findInteraction(key) {
  return INTERACTIONS.find((i) => i.key === key)
}

export {
  ShyNo, MultiplyingYes, HoldToYes, InvisibleNo, SwappingLabels,
  MagneticYes, TypeToConfirm, SlideToAccept, ShyBoldYes, CountdownNo,
}
