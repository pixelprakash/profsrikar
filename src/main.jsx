import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter-tight'
import './index.css'
import App from './App.jsx'
import { headTags, resolve } from './routes.js'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App pathname={window.location.pathname} />
  </StrictMode>
)

// Built pages arrive prerendered, so React only attaches to them. In `vite dev`
// the root is empty, so render from scratch and fill in the <head> the same
// way the prerender script would.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  document.head.insertAdjacentHTML('beforeend', headTags(resolve(window.location.pathname)))
  createRoot(root).render(app)
}

// Gentle fade-in as sections enter the view. Content is fully visible without
// JavaScript and for people who ask for reduced motion (see index.css).
function reveal() {
  const items = document.querySelectorAll('.reveal:not(.is-in)')
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  )
  items.forEach((el) => io.observe(el))
}
requestAnimationFrame(reveal)
