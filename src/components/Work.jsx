import Section from './Section.jsx'
import Entry from './Entry.jsx'
import { experience } from '../content/site.js'

export default function Work() {
  return (
    <Section id="work" title="Work">
      <ul className="entries entries--work">
        {experience.map((job) => (
          <Entry
            key={job.company + job.start}
            title={job.company}
            meta={`${job.start} — ${job.end}`}
            metaLabel="Dates"
            subtitle={job.role}
          >
            {job.initiatives ? (
              job.initiatives.map((it) => (
                <p key={it.name} className="entry-desc">
                  <strong className="initiative-name">{it.name}.</strong> {it.text}
                </p>
              ))
            ) : (
              <p className="entry-desc">{job.description}</p>
            )}
          </Entry>
        ))}
      </ul>
    </Section>
  )
}
