import { useEffect, useMemo } from 'react'
import { profile } from '../content/site.js'
import { findArticle, formatLongDate, renderMarkdown } from '../lib/writing.js'

export default function Article({ slug }) {
  const article = findArticle(slug)
  const html = useMemo(() => (article ? renderMarkdown(article.body) : ''), [article])

  useEffect(() => {
    if (article) document.title = `${article.title} — ${profile.name}`
  }, [article])

  return (
    <article className="article">
      <a href="#writing" className="back-link">
        <span aria-hidden="true">← </span>Back to writing
      </a>

      {article ? (
        <>
          <header className="article-head">
            <h1 className="article-title">{article.title}</h1>
            <p className="article-meta">
              {article.date && (
                <time dateTime={article.date.toISOString().slice(0, 10)}>{formatLongDate(article.date)}</time>
              )}
              {article.date && ' · '}
              {article.readingMinutes} min read
            </p>
          </header>
          <div className="prose article-body" dangerouslySetInnerHTML={{ __html: html }} />
        </>
      ) : (
        <header className="article-head">
          <h1 className="article-title">Not found</h1>
          <p className="muted">There’s no article at this address.</p>
        </header>
      )}
    </article>
  )
}
