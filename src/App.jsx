import { useEffect, useLayoutEffect } from 'react'
import Header from './components/Header.jsx'
import Intro from './components/Intro.jsx'
import Work from './components/Work.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Bookshelf from './components/Bookshelf.jsx'
import Currently from './components/Currently.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Article from './components/Article.jsx'
import MessageWidget from './components/MessageWidget.jsx'
import { profile } from './content/site.js'
import { useRoute } from './lib/route.js'
import './App.css'

const HOME_TITLE = `${profile.name} — ${profile.role}`

export default function App() {
  const route = useRoute()

  // Switching between home and an article swaps the whole page, so the
  // browser's own anchor scroll can't help: do it by hand once rendered.
  useLayoutEffect(() => {
    if (route.view === 'article') {
      window.scrollTo(0, 0)
    } else if (route.section) {
      document.getElementById(route.section)?.scrollIntoView()
    }
    // Only on a view change; same-page anchors scroll natively.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.view, route.slug])

  useEffect(() => {
    if (route.view === 'home') document.title = HOME_TITLE
  }, [route.view])

  return (
    <>
      {/* Focuses <main> directly: a #main hash would be read as a home-page route. */}
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header view={route.view} />
      <main id="main" className="page" tabIndex={-1}>
        {route.view === 'article' ? (
          <Article slug={route.slug} />
        ) : (
          <>
            <Intro />
            <Work />
            <Projects />
            <Education />
            <Bookshelf />
            <Currently />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {profile.messageWidget && <MessageWidget />}
    </>
  )
}
