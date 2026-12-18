import { projects } from '../data/content.js'

export default function NotFound() {
  return (
    <section className="hero wrap" aria-labelledby="nf-title">
      <h1 id="nf-title" className="hero__title">
        This page isn’t here.
      </h1>
      <div className="hero__foot">
        <p className="hero__lead">It may have moved. These are the pages that exist:</p>
        <ul className="plain-list hero__links-list">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about/">About</a>
          </li>
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`/work/${p.slug}/`}>{p.shortTitle || p.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
