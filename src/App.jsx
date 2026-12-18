import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Project from './pages/Project.jsx'
import { resolve } from './routes.js'

export default function App({ pathname }) {
  const route = resolve(pathname)
  let page
  if (route.kind === 'home') page = <Home />
  else if (route.kind === 'about') page = <About />
  else if (route.kind === 'project') page = <Project project={route.project} />
  else page = <NotFound />

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header current={route.kind === 'about' ? '/about/' : null} />
      <main id="main" tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </>
  )
}
