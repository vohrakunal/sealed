import { useHashRoute, navigate } from './router.js'
import { findDesign } from './designs/index.js'
import Gallery from './Gallery.jsx'
import Create from './Create.jsx'
import Interactions from './Interactions.jsx'

export default function App() {
  const { route } = useHashRoute()

  if (route === 'home') {
    return (
      <main className="app">
        <Gallery />
      </main>
    )
  }

  if (route === 'create') {
    return (
      <main className="app">
        <Create />
      </main>
    )
  }

  if (route === 'interactions') {
    return (
      <main className="app">
        <Interactions />
      </main>
    )
  }

  const design = findDesign(route)

  if (!design) {
    return (
      <main className="app">
        <section className="card not-found">
          <p className="big-emoji">🤔</p>
          <h1>That page wandered off.</h1>
          <button className="btn btn-primary" onClick={() => navigate('home')}>
            ← Back to the gallery
          </button>
        </section>
      </main>
    )
  }

  const { Component } = design
  return (
    <main className="app">
      <button
        className="back-link"
        onClick={() => navigate('home')}
        aria-label="Back to gallery"
      >
        ← all designs
      </button>
      <Component />
    </main>
  )
}
