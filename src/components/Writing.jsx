import Section from './Section.jsx'
import { articles, formatShortDate } from '../lib/writing.js'

export default function Writing() {
  return (
    <Section id="writing" title="Writing">
      {articles.length === 0 ? (
        <p className="muted">Nothing published here yet.</p>
      ) : (
        <ul className="entries">
          {articles.map((a) => (
            <li key={a.slug} className="entry">
              <div className="entry-head">
                <h3 className="entry-title entry-title--article">
                  <a href={`#/writing/${a.slug}`} className="text-link">
                    {a.title}
                  </a>
                </h3>
                {a.date && (
                  <time className="entry-meta" dateTime={a.date.toISOString().slice(0, 10)}>
                    {formatShortDate(a.date)}
                  </time>
                )}
              </div>
              {a.description && <p className="entry-desc">{a.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
