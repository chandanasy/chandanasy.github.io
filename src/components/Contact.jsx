import Section from './Section.jsx'
import { LinkRow } from './ArrowLink.jsx'
import { profile } from '../content/site.js'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <LinkRow
        className="link-row--stacked"
        links={[
          { label: profile.email, href: `mailto:${profile.email}` },
          { label: 'LinkedIn', href: profile.linkedin },
          { label: 'GitHub', href: profile.github },
          { label: 'VSCO', href: profile.vsco },
        ]}
      />
    </Section>
  )
}
