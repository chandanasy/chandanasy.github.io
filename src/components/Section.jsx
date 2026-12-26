// A titled page section. Every top-level block on the home page uses this
// so headings and spacing stay consistent.
export default function Section({ id, title, className = '', children }) {
  const headingId = `${id}-heading`
  return (
    <section id={id} className={`section${className ? ' ' + className : ''}`} aria-labelledby={headingId}>
      <h2 id={headingId} className="section-title">
        {title}
      </h2>
      {children}
    </section>
  )
}
