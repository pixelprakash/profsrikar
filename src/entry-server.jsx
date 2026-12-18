import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { headTags, paths, resolve } from './routes.js'

export { paths }
// oxlint-disable-next-line react/only-export-components
export * as content from './data/content.js'

export function render(pathname) {
  const route = resolve(pathname)
  return {
    html: renderToString(<App pathname={pathname} />),
    head: headTags(route),
  }
}
