import { person, UPDATED, UPDATED_LABEL } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <p className="site-footer__name">
          {person.name}
          <br />
          <span className="muted">
            {person.role}, {person.department}, {person.institutionShort}
          </span>
        </p>

        <ul className="site-footer__links">
          {person.profiles.map((p) => (
            <li key={p.href}>
              <a href={p.href} rel="noopener">
                {p.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="site-footer__note muted">
          Put together from public sources, each cited on its page. Last updated{' '}
          <time dateTime={UPDATED}>{UPDATED_LABEL}</time>.
        </p>
      </div>
    </footer>
  )
}
