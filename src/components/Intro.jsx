import { profile, intro, introLinks } from '../content/site.js'
import { inline } from '../lib/inline.jsx'
import { LinkRow } from './ArrowLink.jsx'

export default function Intro() {
  return (
    <section id="top" className="intro" aria-label="Introduction">
      <h1 className="intro-name">{profile.name}</h1>
      {profile.photo && (
        <img className="intro-photo" src={profile.photo} alt={`Photo of ${profile.firstName}`} width="300" height="300" />
      )}
      <div className="prose">
        {intro.map((p, i) => (
          <p key={i}>{inline(p)}</p>
        ))}
      </div>
      <LinkRow links={introLinks} className="intro-links" />
    </section>
  )
}
