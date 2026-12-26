import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Section from './Section.jsx'
import ReadingPanel from './ReadingPanel.jsx'
import { books } from '../content/books.js'

const surname = (author) =>
  author
    .split('&')[0]
    .trim()
    .split(' ')
    .filter((w) => !/^(Jr|Sr)\.?$/.test(w))
    .pop()

// A leaning book needs room at its base so its top can rest on the book
// to its left instead of overlapping it.
function leanGap(book, prev) {
  if (!book.lean || book.lean >= 0) return 0
  const contact = Math.min(book.height, prev ? prev.height : book.height)
  return Math.round(contact * Math.sin((-book.lean * Math.PI) / 180))
}

// Spine lettering is ordinary horizontal text, laid out at the length of
// the spine and rotated 90° (see .spine-title in App.css) — that measures
// the same in every browser, unlike vertical writing-mode. Each line of
// lettering is sized here: start large and step down until the text sits
// inside its box with a hair of margin, so no title or author is ever cut.
// Sizes are in base px and multiplied by the shelf's --shelf-scale.
const FIT = { title: [13, 5.5], author: [9, 5] }
const SAFETY = 1 // px kept clear on every side

function contentBox(el) {
  const cs = getComputedStyle(el)
  return {
    length: el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - SAFETY * 2,
    across: el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - SAFETY * 2,
  }
}

function fitLettering(shelf) {
  const scale = parseFloat(getComputedStyle(shelf).getPropertyValue('--shelf-scale')) || 1
  shelf.querySelectorAll('[data-fit]').forEach((box) => {
    const text = box.firstElementChild
    const [max, min] = FIT[box.dataset.fit]
    const { length, across } = contentBox(box)
    // Before rotation, the text's width runs along the spine and its height across it.
    text.style.width = `${Math.max(0, length)}px`
    const fits = () => text.scrollWidth <= length + 0.5 && text.offsetHeight <= across + 0.5
    let size = max
    text.style.fontSize = `${size * scale}px`
    while (size > min && !fits()) {
      size -= 0.25
      text.style.fontSize = `${size * scale}px`
    }
    box.dataset.fits = fits() ? 'yes' : 'no'
  })
}

function Spine({ book, prev, selected, onSelect }) {
  const s = book.spine
  const reading = book.readingStatus === 'reading'
  const gap = leanGap(book, prev)
  return (
    <li className="book" style={gap ? { marginLeft: `calc(${gap}px * var(--shelf-scale))` } : undefined}>
      <button
        type="button"
        id={`spine-${book.id}`}
        className="spine"
        data-finish={s.finish || 'paper'}
        data-design={s.design || 'plain'}
        data-type={s.type || 'serif'}
        style={{
          '--spine': s.color,
          '--ink': s.ink,
          '--accent': s.accent || s.ink,
          '--h': `${book.height}px`,
          '--w': `${book.width}px`,
          '--lean': `${book.lean || 0}deg`,
        }}
        aria-expanded={selected}
        aria-controls="reading-panel"
        aria-label={`${book.title} by ${book.author}${reading ? ', currently reading' : ''}`}
        onClick={() => onSelect(selected ? null : book.id)}
      >
        <span className="spine-title" data-fit="title" aria-hidden="true">
          <span className={s.caps ? 'is-caps' : undefined}>{book.title}</span>
        </span>
        <span className="spine-author" data-fit="author" aria-hidden="true">
          <span>{surname(book.author)}</span>
        </span>
        {reading && <span className="spine-ribbon" aria-hidden="true" />}
      </button>
    </li>
  )
}

export default function Bookshelf() {
  const [selectedId, setSelectedId] = useState(null)
  const shelfRef = useRef(null)
  const selected = books.find((b) => b.id === selectedId) || null

  useLayoutEffect(() => {
    const shelf = shelfRef.current
    if (!shelf) return
    const refit = () => fitLettering(shelf)
    refit()
    document.fonts?.ready.then(refit)
    let frame = 0
    const onResize = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(refit)
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const close = useCallback(() => {
    if (!selectedId) return
    const id = selectedId
    setSelectedId(null)
    document.getElementById(`spine-${id}`)?.focus()
  }, [selectedId])

  // Escape puts the book back.
  useEffect(() => {
    if (!selectedId) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [selectedId, close])

  const step = (delta) => {
    const i = books.findIndex((b) => b.id === selectedId)
    setSelectedId(books[(i + delta + books.length) % books.length].id)
  }

  return (
    <Section id="books" title="Books">
      <div className="shelf" ref={shelfRef}>
        <div className="shelf-unit">
          <ul className="shelf-row" aria-label="Bookshelf">
            {books.map((b, i) => (
              <Spine key={b.id} book={b} prev={books[i - 1]} selected={b.id === selectedId} onSelect={setSelectedId} />
            ))}
          </ul>
          <div className="shelf-board" aria-hidden="true" />
        </div>
      </div>

      <ReadingPanel
        book={selected}
        position={selected ? books.indexOf(selected) + 1 : 0}
        total={books.length}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
        onClose={close}
      />
    </Section>
  )
}
