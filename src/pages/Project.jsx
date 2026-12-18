import Plate from '../components/Plate.jsx'
import { projects } from '../data/content.js'

export default function Project({ project }) {
  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]

  return (
    <article className="project">
      <header className="wrap project__head">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li>
              <a href="/#work">Work</a>
            </li>
            <li aria-current="page">{project.shortTitle || project.title}</li>
          </ol>
        </nav>
        <h1 className="project__title">{project.title}</h1>
        <p className="lede project__summary">{project.summary}</p>
        <dl className="facts">
          {project.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap">
        <div className="project__plate">
          <Plate kind={project.plate} />
        </div>
      </div>

      <div className="wrap project__body">
        <div className="prose">
          {project.body.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}

          {project.quote && (
            <figure className="quote">
              <blockquote>
                <p>“{project.quote.text}”</p>
              </blockquote>
              <figcaption>{project.quote.by}</figcaption>
            </figure>
          )}

          {project.citation && (
            <section aria-labelledby="cite-title" className="cite">
              <h2 id="cite-title" className="small-heading">
                How to cite
              </h2>
              <p>{project.citation}</p>
            </section>
          )}
        </div>
      </div>

      {project.images && (
        <div className="wrap gallery">
          {project.images.map((img) => (
            <figure key={img.src} className="gallery__item">
              <picture>
                <source srcSet={img.webp} type="image/webp" />
                <img
                  src={img.src}
                  width={img.width}
                  height={img.height}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>{img.caption}</figcaption>
            </figure>
          ))}
          {project.imageCredit && <p className="gallery__credit muted">{project.imageCredit}</p>}
        </div>
      )}

      <div className="wrap project__body">
        <section className="sources prose" aria-labelledby="sources-title">
          <h2 id="sources-title" className="small-heading">
            Sources
          </h2>
          <ul className="plain-list">
            {project.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <nav className="wrap next" aria-label="Next project">
        <a href={`/work/${next.slug}/`} className="next__link">
          <span className="next__label">Next project</span>
          <span className="next__title">
            {next.shortTitle || next.title} <span className="arrow" aria-hidden="true">→</span>
          </span>
        </a>
      </nav>
    </article>
  )
}
