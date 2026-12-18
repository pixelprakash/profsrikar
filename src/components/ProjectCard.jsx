import Plate from './Plate.jsx'

// The title link stretches over the whole card (see .card__link::after), so
// the card has one link for screen readers and one tab stop for keyboards.
export default function ProjectCard({ project, wide = false, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const meta = [project.client, project.year].filter(Boolean).join(', ')
  return (
    <article className={`card reveal${wide ? ' card--wide' : ''}`}>
      <div className="card__media">
        <Plate kind={project.plate} />
      </div>
      <div className="card__text">
        <H className="card__title">
          <a className="card__link" href={`/work/${project.slug}/`}>
            {project.shortTitle || project.title}
          </a>
        </H>
        <p className="card__summary">{project.summary}</p>
        <p className="card__meta">{meta}</p>
        <span className="card__more" aria-hidden="true">
          View project <span className="arrow">→</span>
        </span>
      </div>
    </article>
  )
}
