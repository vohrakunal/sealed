import Techy from './techy/Techy.jsx'
import Romantic from './romantic/Romantic.jsx'
import Cinematic from './cinematic/Cinematic.jsx'
import Arcade from './arcade/Arcade.jsx'

// The registry. Each entry becomes its own URL: /#/<route>.
// Add a design here and it shows up in the gallery automatically.
export const DESIGNS = [
  {
    route: 'techy',
    name: 'The Pull Request',
    tagline: 'A software engineer’s proposal',
    emoji: '💻',
    accent: '#ff5d8f',
    defaultIx: 'countdown', // 🎤 No works for 3s — very "merge window closing"
    Component: Techy,
  },
  {
    route: 'romantic',
    name: 'The Love Letter',
    tagline: 'Soft, dreamy, heartfelt',
    emoji: '💌',
    accent: '#ff8fb1',
    defaultIx: 'hold', // ⏳ hold-to-commit suits the tender mood
    Component: Romantic,
  },
  {
    route: 'cinematic',
    name: 'Our Story',
    tagline: 'A movie in three chapters',
    emoji: '🎬',
    accent: '#c9a227',
    defaultIx: 'type', // ⌨️ type "yes", burst hearts — a written ending
    Component: Cinematic,
  },
  {
    route: 'arcade',
    name: 'Love Quest',
    tagline: 'Retro two-player game',
    emoji: '🕹️',
    accent: '#3fd17a',
    defaultIx: 'slide', // 🎚️ slide-to-accept reads like a game control
    Component: Arcade,
  },
]

export function findDesign(route) {
  return DESIGNS.find((d) => d.route === route)
}
