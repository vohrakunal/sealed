import { useEffect, useState } from 'react'

// A short, charming "boot sequence" — sets the techy tone without overstaying.
const LINES = [
  '$ git checkout -b our-future',
  "Switched to a new branch 'our-future'",
  '$ npm run deploy --target=forever',
  'Compiling feelings…           done ✓',
  'Bundling memories…            done ✓',
  'Optimizing for one person…    done ✓',
  '$ ready.',
]

export default function Terminal({ onDone }) {
  const [shown, setShown] = useState([])

  useEffect(() => {
    let i = 0
    const tick = () => {
      setShown((prev) => [...prev, LINES[i]])
      i += 1
      if (i < LINES.length) {
        timer = setTimeout(tick, 520)
      } else {
        timer = setTimeout(onDone, 900)
      }
    }
    let timer = setTimeout(tick, 350)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <section className="card terminal" aria-label="boot sequence">
      <div className="terminal-bar">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
        <span className="terminal-title">~/us — zsh</span>
      </div>
      <div className="terminal-body">
        {shown.map((line, idx) => (
          <div className="terminal-line" key={idx}>
            {line}
          </div>
        ))}
        <div className="terminal-line">
          <span className="cursor" />
        </div>
      </div>
    </section>
  )
}
