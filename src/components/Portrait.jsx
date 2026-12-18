import { person } from '../data/content.js'

// The only public portrait is 220 px square, so it is shown at that size or
// smaller and never stretched.
export default function Portrait({ caption = true }) {
  return (
    <figure className="portrait">
      <picture>
        <source srcSet={person.portraitWebp} type="image/webp" />
        <img
          src={person.portrait}
          width="220"
          height="220"
          alt={`Portrait of ${person.name}, smiling, in glasses.`}
          loading="lazy"
          decoding="async"
        />
      </picture>
      {caption && (
        <figcaption>
          {person.name}
          <br />
          <span className="muted">
            {person.role}, {person.institutionShort}
          </span>
        </figcaption>
      )}
    </figure>
  )
}
