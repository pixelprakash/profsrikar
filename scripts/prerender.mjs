// Turns the client build into a static site: one complete HTML file per page
// (readable without JavaScript by people, search engines and AI agents), plus
// 404.html, sitemap.xml, robots.txt, llms.txt and llms-full.txt.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`
const ssr = `${root}dist-ssr`

const { render, paths, content } = await import(pathToFileURL(`${ssr}/entry-server.js`).href)
const { SITE_URL, UPDATED, person, projects, lab, industry, education, focusGroups, recognition, publications } = content

const latin = (await readdir(`${dist}/assets`)).find((f) => /^inter-tight-latin-wght/.test(f))
const preload = latin
  ? `<link rel="preload" href="/assets/${latin}" as="font" type="font/woff2" crossorigin>\n    `
  : ''
const template = (await readFile(`${dist}/index.html`, 'utf8')).replace('<!--head-->', `${preload}<!--head-->`)

async function write(file, text) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, text)
}

function page(pathname) {
  const { html, head } = render(pathname)
  return template.replace('<!--head-->', head).replace('<!--app-->', html)
}

for (const p of paths) {
  await write(`${dist}${p}index.html`, page(p))
}
await write(`${dist}/404.html`, page('/404/'))

// sitemap.xml
const urls = paths
  .map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${UPDATED}</lastmod>\n  </url>`)
  .join('\n')
await write(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

// robots.txt: open to search engines and AI crawlers alike.
await write(`${dist}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// llms.txt (https://llmstxt.org): a short map of the site for language models.
const list = (items) => items.map((i) => `- ${i}`).join('\n')
const llms = `# ${person.name}

> ${person.summary}

${person.name} (also written ${person.altNames.slice(0, 2).join(', ')}) is an architect and industrial designer with ${industry.years} years of industry experience at ${industry.ledAt.join(', ')}. He studied at the National Institute of Design (India) and Politecnico di Milano (Italy). Contact: ${person.email}.

## Pages

- [Home](${SITE_URL}/): overview, selected work, research interests, contact
- [About](${SITE_URL}/about/): background, education, lab, research interests, recognition, writing, memberships
${projects.map((p) => `- [${p.title}](${SITE_URL}/work/${p.slug}/): ${p.summary}`).join('\n')}

## Optional

- [Full text of every page](${SITE_URL}/llms-full.txt)
${person.profiles.map((p) => `- [${p.label}](${p.href})`).join('\n')}
`
await write(`${dist}/llms.txt`, llms)

const full = `# ${person.name}

> ${person.summary}

Last updated: ${UPDATED}. Every fact below comes from a public source, cited per project.

## Contact

- Email: ${person.email}
- Phone: ${person.phone}
- Office: ${person.office.join(', ')}

## Background

${industry.years} years in industry. Design leadership roles at ${industry.ledAt.join(', ')}. Led global consulting assignments for ${industry.consultedFor.join(' and ')}. Areas: ${industry.areas.join('; ')}.

## Education

${list(education.map((e) => `${e.degree}, ${e.school}`))}

## Lab: ${lab.name} (${lab.full})

${lab.text}

## Research interests

${focusGroups.map((g) => `- ${g.title}: ${g.items.join(', ')}`).join('\n')}

## Recognition

${list(recognition)}

## Writing

${list(publications.map((p) => `${p.authors} (${p.year}). ${p.title}. ${p.venue}. ${p.href}`))}

## Work

${projects
  .map(
    (p) => `### ${p.title}

${p.summary}

${p.facts.map(([k, v]) => `- ${k}: ${v}`).join('\n')}

${p.body.join('\n\n')}
${p.quote ? `\n> ${p.quote.text}\n> (${p.quote.by})\n` : ''}
Sources:
${p.sources.map((s) => `- ${s.label}: ${s.href}`).join('\n')}

Page: ${SITE_URL}/work/${p.slug}/
`,
  )
  .join('\n')}`
await write(`${dist}/llms-full.txt`, full)

await rm(ssr, { recursive: true, force: true })
console.log(`prerendered ${paths.length} pages + 404, sitemap, robots, llms.txt`)
