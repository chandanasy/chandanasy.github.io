import Section from './Section.jsx'
import Entry from './Entry.jsx'
import { education } from '../content/site.js'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="entries">
        {education.map((e) => (
          <Entry key={e.school} title={e.school} meta={`${e.start} — ${e.end}`} metaLabel="Dates" subtitle={e.degree}>
            {e.description && <p className="entry-desc">{e.description}</p>}
          </Entry>
        ))}
      </ul>
    </Section>
  )
}
