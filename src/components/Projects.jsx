import Section from './Section.jsx'
import Entry from './Entry.jsx'
import ArrowLink from './ArrowLink.jsx'
import { projects } from '../content/site.js'

export default function Projects() {
  return (
    <Section id="projects" title="Things I’ve Built">
      <ul className="entries">
        {projects.map((p) => (
          <Entry key={p.name} title={p.github ? <ArrowLink href={p.github} className="title-link">{p.name}</ArrowLink> : p.name}>
            <p className="entry-desc">{p.description}</p>
            {p.stack?.length > 0 && (
              <p className="entry-stack">
                <span className="sr-only">Built with: </span>
                {p.stack.join(' · ')}
              </p>
            )}
          </Entry>
        ))}
      </ul>
    </Section>
  )
}
