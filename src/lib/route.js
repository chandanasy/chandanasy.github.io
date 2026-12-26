import { useEffect, useState } from 'react'

// Tiny hash router. "#/writing/<slug>" is an article; any other hash
// ("#work", "#top", "") is the home page, scrolled to that section.
// Hash routes need no server config, so the site still deploys as static files.

function parse(hash) {
  const article = hash.match(/^#\/writing\/([\w-]+)\/?$/)
  if (article) return { view: 'article', slug: article[1] }
  return { view: 'home', section: hash.startsWith('#') && hash.length > 1 ? hash.slice(1) : '' }
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
