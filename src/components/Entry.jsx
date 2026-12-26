// One editorial row: bold title on the left, dates (or other quiet metadata)
// on the right, an optional subtitle beneath, then whatever body it's given.
export default function Entry({ title, meta, metaLabel, subtitle, children }) {
  return (
    <li className="entry">
      <div className="entry-head">
        <h3 className="entry-title">{title}</h3>
        {meta && (
          <span className="entry-meta">
            {metaLabel && <span className="sr-only">{metaLabel}: </span>}
            {meta}
          </span>
        )}
      </div>
      {subtitle && <p className="entry-sub">{subtitle}</p>}
      {children}
    </li>
  )
}
