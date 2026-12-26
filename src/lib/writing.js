import { renderMarkdown } from './markdown.js'

// Every Markdown file in src/content/writing becomes an article at
// #/writing/<filename>. Files starting with "_" and drafts are skipped.
const files = import.meta.glob('../content/writing/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const WORDS_PER_MINUTE = 220

function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i === -1) continue
    const key = line.slice(0, i).trim()
    let value = line.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2')
    if (value === 'true') value = true
    else if (value === 'false') value = false
    data[key] = value
  }
  return { data, body: raw.slice(match[0].length) }
}

// "2025-05-14" → a local Date (avoids the UTC off-by-one of new Date(string)).
function parseDate(value) {
  const m = String(value || '').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/)
  return m ? new Date(+m[1], +m[2] - 1, +(m[3] || 1)) : null
}

export const formatShortDate = (d) =>
  d ? d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : ''
export const formatLongDate = (d) =>
  d ? d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''

export const articles = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '')
    const { data, body } = parseFrontMatter(raw)
    const words = body.trim().split(/\s+/).filter(Boolean).length
    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      date: parseDate(data.date),
      draft: data.draft === true,
      readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      body,
    }
  })
  .filter((a) => !a.slug.startsWith('_') && !a.draft)
  .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0))

export const findArticle = (slug) => articles.find((a) => a.slug === slug)

export { renderMarkdown }
