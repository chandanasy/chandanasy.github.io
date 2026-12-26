import { useEffect, useRef, useState } from 'react'
import { renderMarkdown } from '../lib/markdown.js'

// Drawn when a book has no cover image: the front board in the spine's livery.
function DrawnCover({ book }) {
  const s = book.spine
  return (
    <div
      className="drawn-cover"
      data-finish={s.finish || 'paper'}
      data-design={s.design || 'plain'}
      data-type={s.type || 'serif'}
      style={{ '--spine': s.color, '--ink': s.ink, '--accent': s.accent || s.ink }}
      aria-hidden="true"
    >
      <span className={`drawn-cover-title${s.caps ? ' is-caps' : ''}`}>{book.title}</span>
      <span className="drawn-cover-author">{book.author}</span>
    </div>
  )
}

function Markdown({ text, className }) {
  return <div className={`prose reading-md ${className || ''}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(text) }} />
}

function Notes({ book }) {
  const passages = (book.passages || []).filter((p) => p && p.text)
  const has = book.marginalia || passages.length || book.rereading

  return (
    <>
      <h4 className="reading-subhead">Marginalia</h4>
      {book.marginalia ? <Markdown text={book.marginalia} /> : !has && <p className="reading-empty">No marginalia yet.</p>}

      {passages.length > 0 && (
        <>
          <h4 className="reading-subhead">Passages</h4>
          {passages.map((p, i) => (
            <blockquote key={i} className="reading-passage">
              <Markdown text={p.text} />
              {p.page && <footer>p. {p.page}</footer>}
            </blockquote>
          ))}
        </>
      )}

      {book.rereading && (
        <>
          <h4 className="reading-subhead">On rereading</h4>
          <Markdown text={book.rereading} />
        </>
      )}
    </>
  )
}

// Inline reading notes that open beneath the shelf. Keeps showing the last
// book while it folds closed, so the closing animation has something in it.
export default function ReadingPanel({ book, position, total, onPrev, onNext, onClose }) {
  const [shown, setShown] = useState(book)
  const ref = useRef(null)
  const open = Boolean(book)

  useEffect(() => {
    if (book) setShown(book)
  }, [book])

  // Bring the panel into view once it has unfolded (it can open below the fold on phones).
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: 'nearest' }), 320)
    return () => clearTimeout(t)
  }, [open, book?.id])

  const status = shown
    ? shown.readingStatus === 'reading'
      ? 'Currently reading'
      : shown.dateFinished
        ? `Finished ${shown.dateFinished}`
        : ''
    : ''

  return (
    <div
      id="reading-panel"
      ref={ref}
      className={`reading${open ? ' is-open' : ''}`}
      role="region"
      aria-label={shown ? `Reading notes: ${shown.title}` : 'Reading notes'}
      inert={open ? undefined : ''}
      onTransitionEnd={(e) => {
        if (!open && e.target === e.currentTarget) setShown(null)
      }}
    >
      <div className="reading-fold">
        {shown && (
          <article className="reading-card" key={shown.id}>
            <div className="reading-cover">
              {shown.cover ? (
                <img src={shown.cover} alt={`Cover of ${shown.title} by ${shown.author}`} width="326" height="500" decoding="async" />
              ) : (
                <DrawnCover book={shown} />
              )}
            </div>

            <div className="reading-body">
              {status && <p className="reading-status">{status}</p>}
              <h3 className="reading-title">{shown.title}</h3>
              <p className="reading-author">{shown.author}</p>
              <Notes book={shown} />
            </div>

            <nav className="reading-nav" aria-label="Browse books">
              <button type="button" onClick={onPrev} aria-label="Previous book">
                ← <span>Previous</span>
              </button>
              <span className="reading-count" aria-hidden="true">
                {position} / {total}
              </span>
              <button type="button" onClick={onNext} aria-label="Next book">
                <span>Next</span> →
              </button>
              <button type="button" className="reading-close" onClick={onClose}>
                Put it back <span aria-hidden="true">×</span>
              </button>
            </nav>
          </article>
        )}
      </div>
    </div>
  )
}
