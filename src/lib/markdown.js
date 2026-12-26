import { marked } from 'marked'

// Markdown → HTML for content the site owner writes (articles, reading notes).
export const renderMarkdown = (text) => marked.parse(text || '', { gfm: true })
