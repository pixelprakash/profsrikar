import Portrait from '../components/Portrait.jsx'
import { Contact } from './Home.jsx'
import {
  education,
  focusGroups,
  industry,
  lab,
  memberships,
  person,
  publications,
  recognition,
} from '../data/content.js'

function Row({ id, title, children }) {
  return (
    <section className="row reveal" aria-labelledby={id}>
      <h2 id={id} className="row__title">
        {title}
      </h2>
      <div className="row__body">{children}</div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <section className="hero hero--page wrap" aria-labelledby="about-title">
        <h1 id="about-title" className="hero__title hero__title--page">
          About Srikar
        </h1>
        <div className="about-intro">
          <Portrait caption={false} />
          <p className="lede">
            {person.name} is an architect and industrial designer, and an {person.role} in the{' '}
            {person.department} at {person.institution}. He leads {lab.name}, {lab.full}.
          </p>
        </div>
      </section>

      <div className="wrap rows">
        <Row id="background" title="Background">
          <p>
            Before teaching, Srikar spent {industry.years} years in industry. He held design leadership roles at{' '}
            {industry.ledAt.slice(0, -1).join(', ')} and {industry.ledAt.at(-1)}, and led global consulting assignments
            for the furniture makers {industry.consultedFor.join(' and ')}.
          </p>
          <p>His work in that time covered:</p>
          <ul className="tick-list">
            {industry.areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p>
            Alongside practice he has travelled widely and taught as visiting faculty at design and architecture schools
            in India and abroad.
          </p>
        </Row>

        <Row id="education" title="Education">
          <ul className="entries">
            {education.map((e) => (
              <li key={e.degree}>
                <strong>{e.degree}</strong>
                <span className="muted">{e.school}</span>
              </li>
            ))}
          </ul>
        </Row>

        <Row id="lab-row" title="Lab">
          <p>
            <strong>
              {lab.name}, {lab.full}.
            </strong>{' '}
            {lab.text}
          </p>
          <p>
            <a className="text-link" href="/#work">
              See the lab’s work <span className="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </Row>

        <Row id="interests" title="Research interests">
          <div className="focus focus--compact">
            {focusGroups.map((g) => (
              <div key={g.title} className="focus__group">
                <h3 className="focus__title">{g.title}</h3>
                <ul className="focus__list">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Row>

        <Row id="recognition" title="Recognition">
          <ul className="tick-list">
            {recognition.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Row>

        <Row id="writing" title="Writing">
          <ol className="entries" reversed>
            {publications.map((p) => (
              <li key={p.title}>
                <strong>
                  {p.slug ? <a href={`/work/${p.slug}/`}>{p.title}</a> : <a href={p.href} rel="noopener">{p.title}</a>}
                </strong>
                <span className="muted">
                  {p.authors}. {p.venue}, {p.year}.
                </span>
              </li>
            ))}
          </ol>
        </Row>

        <Row id="memberships" title="Memberships">
          <ul className="entries entries--inline">
            {memberships.map((m) => (
              <li key={m.short}>
                {m.long ? (
                  <>
                    <abbr title={m.long}>{m.short}</abbr>
                    <span className="muted">{m.long}</span>
                  </>
                ) : (
                  <strong>{m.short}</strong>
                )}
              </li>
            ))}
          </ul>
        </Row>
      </div>

      <Contact />
    </>
  )
}
