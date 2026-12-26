import Section from './Section.jsx'
import { currently } from '../content/site.js'

export default function Currently() {
  const items = currently.filter((c) => c.value && c.value.trim())
  if (items.length === 0) return null

  return (
    <Section id="currently" title="Currently" className="currently">
      <dl className="currently-list">
        {items.map((c) => (
          <div key={c.label} className="currently-item">
            <dt>{c.label}</dt>
            <dd>{c.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
