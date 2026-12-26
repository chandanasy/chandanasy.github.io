import { useEffect, useState } from 'react'
import { profile } from '../content/site.js'
import ThemeToggle from './ThemeToggle.jsx'

const navItems = [
  { label: 'Home', id: 'top' },
  { label: 'Work', id: 'work' },
  { label: 'Books', id: 'books' },
  { label: 'GitHub', href: profile.github, external: true },
  { label: 'Contact', id: 'contact' },
]

const spyIds = navItems.filter((i) => i.id).map((i) => i.id)

// Which section is under the upper third of the viewport. At the very bottom
// of the page the last section wins, even if it's too short to reach that line.
function useActiveSection(enabled) {
  const [active, setActive] = useState('top')

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setActive(spyIds[spyIds.length - 1])
      const line = window.innerHeight * 0.35
      let current = spyIds[0]
      for (const id of spyIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enabled])

  return active
}

export default function Header({ view }) {
  const spied = useActiveSection(view === 'home')
  const active = view === 'article' ? null : spied

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => {
              const isActive = item.id === active
              return (
                <li key={item.label}>
                  <a
                    href={item.external ? item.href : `#${item.id}`}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? (view === 'article' ? 'page' : 'location') : undefined}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.label}
                    {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
