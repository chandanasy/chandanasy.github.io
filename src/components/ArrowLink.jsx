const isExternal = (href) => /^https?:\/\//.test(href)

// An inline text link with a small diagonal arrow that nudges up-right on hover.
// External http(s) links open in a new tab.
export default function ArrowLink({ href, children, className = '' }) {
  const external = isExternal(href)
  return (
    <a
      href={href}
      className={`arrow-link${className ? ' ' + className : ''}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      <span className="arrow" aria-hidden="true">
        ↗
      </span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

// A row of ArrowLinks; entries without an href are skipped.
export function LinkRow({ links, className = '' }) {
  const visible = links.filter((l) => l.href)
  if (visible.length === 0) return null
  return (
    <ul className={`link-row${className ? ' ' + className : ''}`}>
      {visible.map((l) => (
        <li key={l.label}>
          <ArrowLink href={l.href}>{l.label}</ArrowLink>
        </li>
      ))}
    </ul>
  )
}
