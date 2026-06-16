import { useEffect, useState } from 'react'

// Tiny hash router — no dependency, works on any static host (GitHub Pages,
// Netlify, plain file://) with zero server config.
//
// We keep BOTH the route and the personalization in the hash so the whole
// link is self-contained and survives any static host:
//     /#/techy?her=Aisha&me=Kunal&q=Will%20you%20marry%20me%3F
// Putting params in the hash (not the real query string) means refreshes and
// direct opens work everywhere without server rewrites.

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [path, queryString = ''] = raw.split('?')
  const route = path.trim() === '' ? 'home' : path.trim()
  const params = new URLSearchParams(queryString)
  return { route, params }
}

export function useHashRoute() {
  const [state, setState] = useState(parseHash)

  useEffect(() => {
    const onChange = () => setState(parseHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return state // { route, params }
}

// Navigate, optionally carrying personalization params along.
export function navigate(route, params) {
  const qs = params ? toQuery(params) : ''
  const path = route === 'home' ? '/' : `/${route}`
  window.location.hash = qs ? `${path}?${qs}` : path
  window.scrollTo(0, 0)
}

// Build a full shareable URL (absolute) for a given route + params.
export function buildShareUrl(route, params) {
  const qs = toQuery(params)
  const base = window.location.origin + window.location.pathname
  return `${base}#/${route}${qs ? `?${qs}` : ''}`
}

function toQuery(params) {
  const usp = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && String(v).trim() !== '') usp.set(k, String(v).trim())
  })
  return usp.toString()
}
