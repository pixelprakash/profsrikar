import ProjectCard from '../components/ProjectCard.jsx'
import Portrait from '../components/Portrait.jsx'
import {
  focusGroups,
  industry,
  lab,
  person,
  projects,
  workedWith,
} from '../data/content.js'

export default function Home() {
  const [featured, ...rest] = projects
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero__title">
          Srikar A V R is an architect and industrial designer, teaching and researching design at IIT Hyderabad.
        </h1>
        <div className="hero__foot">
          <p className="hero__lead">
            He leads DSSI Labs, Design for Social and Spatial Impact, where his work moves between learning spaces
            for children, temple heritage across Asia and the way people work.
          </p>
          <p className="hero__links">
            <a className="text-link" href="#work">
              Selected work <span className="arrow" aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="/about/">
              Full profile <span className="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </section>

      <section id="work" className="section wrap" aria-labelledby="work-title">
        <h2 id="work-title" className="section__title">
          Selected work
        </h2>
        <ProjectCard project={featured} wide />
        <div className="grid-staggered">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="section wrap about-band" aria-labelledby="about-title">
        <div className="about-band__aside reveal">
          <Portrait />
        </div>
        <div className="about-band__main reveal">
          <h2 id="about-title" className="section__title">
            {industry.years} years in industry, then the studio.
          </h2>
          <p className="lede">
            Trained as an architect and an industrial designer, Srikar led design teams at{' '}
            {industry.ledAt.slice(0, -1).join(', ')} and {industry.ledAt.at(-1)}, working across research and
            development, advanced materials, sustainability and workplace strategy. He has led consulting work for{' '}
            {industry.consultedFor.join(' and ')}.
          </p>
          <p>
            He studied product design at the National Institute of Design and strategic design and innovation at
            Politecnico di Milano, and was nominated India’s design ambassador to Scandinavia, representing Godrej’s
            work in healthcare design. Today he is an {person.role} in the {person.department} at {person.institutionShort}.
          </p>
          <dl className="figures">
            <div>
              <dt>Years in industry</dt>
              <dd>{industry.years}</dd>
            </div>
            <div>
              <dt>DSSI Labs founded</dt>
              <dd>{lab.founded}</dd>
            </div>
            <div>
              <dt>Master’s degrees</dt>
              <dd>2</dd>
            </div>
          </dl>
          <p>
            <a className="text-link" href="/about/">
              Read the full profile <span className="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="focus-title">
        <h2 id="focus-title" className="section__title">
          What he works on
        </h2>
        <div className="focus">
          {focusGroups.map((g) => (
            <div key={g.title} className="focus__group reveal">
              <h3 className="focus__title">{g.title}</h3>
              <ul className="focus__list">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="lab" className="band" aria-labelledby="lab-title">
        <div className="wrap lab">
          <h2 id="lab-title" className="section__title lab__title reveal">
            {lab.name}
            <span className="lab__full">{lab.full}</span>
          </h2>
          <div className="lab__body reveal">
            <p className="lede">{lab.text}</p>
            <ul className="lab__list">
              {projects.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <a href={`/work/${p.slug}/`}>{p.shortTitle || p.title}</a>
                  <span className="muted">{p.year || p.type}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="clients-title">
        <h2 id="clients-title" className="section__title">
          Worked with
        </h2>
        <ul className="names reveal">
          {workedWith.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>

      <Contact />
    </>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section wrap contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact__title">
        Get in touch
      </h2>
      <p className="contact__email">
        <a href={`mailto:${person.email}`}>{person.email}</a>
      </p>
      <div className="contact__grid">
        <div>
          <h3 className="small-heading">Phone</h3>
          <p>
            <a href={person.phoneHref}>{person.phone}</a>
          </p>
        </div>
        <div>
          <h3 className="small-heading">Office</h3>
          <address>
            {person.office.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
        </div>
        <div>
          <h3 className="small-heading">Profiles</h3>
          <ul className="plain-list">
            {person.profiles.map((p) => (
              <li key={p.href}>
                <a href={p.href} rel="noopener">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
