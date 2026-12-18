import { useEffect, useRef, useState } from 'react'
import { nav, person } from '../data/content.js'

// Desktop: inline links. Phones: a "Menu" button that opens a full-screen
// panel. Without JavaScript the links simply stay visible and wrap (see
// `html:not(.js)` rules in index.css), so the site works with no script.
export default function Header({ current }) {
  const [open, setOpen] = useState(false)
  const panelId = 'site-menu'
  const buttonRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const outside = document.querySelectorAll('main, footer, .skip')
    outside.forEach((el) => el.setAttribute('inert', ''))
    document.documentElement.classList.add('menu-open')
    panelRef.current?.querySelector('a')?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 52rem)')
    const onWide = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      outside.forEach((el) => el.removeAttribute('inert'))
      document.documentElement.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <a className="wordmark" href="/" aria-label={`${person.name}, home`}>
          <span aria-hidden="true">Srikar A V R</span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id={panelId}
          ref={panelRef}
          className={`site-nav${open ? ' is-open' : ''}`}
          aria-label="Main"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current === item.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="site-nav__contact">
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
        </nav>
      </div>
    </header>
  )
}
