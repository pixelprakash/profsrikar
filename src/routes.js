import { person, projects, projectBySlug, SITE_URL, UPDATED } from './data/content.js'

// Every page the site has. The prerender script writes one HTML file per path.
export const paths = ['/', '/about/', ...projects.map((p) => `/work/${p.slug}/`)]

export function resolve(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  if (path === '/') return { kind: 'home', path }
  if (path === '/about/') return { kind: 'about', path }
  const m = path.match(/^\/work\/([^/]+)\/$/)
  if (m) {
    const project = projectBySlug(m[1])
    if (project) return { kind: 'project', path, project }
  }
  return { kind: 'notfound', path }
}

const personId = `${SITE_URL}/#person`

function personLd() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: person.name,
    alternateName: person.altNames,
    jobTitle: person.role,
    description: person.summary,
    image: `${SITE_URL}${person.portrait}`,
    url: `${SITE_URL}/`,
    email: `mailto:${person.email}`,
    telephone: person.phoneHref.replace('tel:', ''),
    workLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Room C-308/A, Academic Block C, IIT Hyderabad, Kandi',
        addressLocality: 'Sangareddy',
        addressRegion: 'Telangana',
        postalCode: '502284',
        addressCountry: 'IN',
      },
    },
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: person.institution,
      url: 'https://iith.ac.in/',
      department: { '@type': 'Organization', name: `${person.department}, ${person.institutionShort}`, url: 'https://design.iith.ac.in/' },
    },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'National Institute of Design' },
      { '@type': 'CollegeOrUniversity', name: 'Politecnico di Milano' },
    ],
    memberOf: [
      { '@type': 'Organization', name: 'Council of Architecture' },
      { '@type': 'Organization', name: 'World Design Organization' },
      { '@type': 'Organization', name: 'Confederation of Indian Industry' },
    ],
    knowsAbout: [
      'Product design', 'Industrial design', 'Furniture design', 'System design', 'Workplace design',
      'Ethnography', 'Advanced materials', 'Additive manufacturing', 'Design innovation',
      'Virtual reality', 'Augmented reality', 'Climate change', 'Health and society', 'Transportation',
    ],
    sameAs: person.profiles.map((p) => p.href),
  }
}

export function meta(route) {
  const base = {
    url: `${SITE_URL}${route.path}`,
    image: `${SITE_URL}/og.png`,
    imageAlt: `${person.name}, architect and industrial designer, IIT Hyderabad`,
    type: 'website',
  }
  const crumbs = (items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })),
  })

  if (route.kind === 'home') {
    return {
      ...base,
      title: `${person.name}: Architect and Industrial Designer, IIT Hyderabad`,
      description:
        'Portfolio of Srikar A V R, Assistant Professor of Design at IIT Hyderabad and lead of DSSI Labs. Learning spaces, heritage research, workplace and product design.',
      jsonld: [
        { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: person.name, inLanguage: 'en-IN' },
        { '@type': 'ProfilePage', url: `${SITE_URL}/`, dateModified: UPDATED, mainEntity: { '@id': personId } },
        personLd(),
      ],
    }
  }
  if (route.kind === 'about') {
    return {
      ...base,
      title: `About ${person.name}: Background, Education and Research`,
      description:
        'Srikar A V R: 13 years of design leadership at Kohler, DuPont, Godrej and Nokia; NID and Politecnico di Milano alumnus; Assistant Professor of Design at IIT Hyderabad.',
      type: 'profile',
      jsonld: [
        { '@type': 'ProfilePage', url: base.url, dateModified: UPDATED, mainEntity: { '@id': personId } },
        personLd(),
        crumbs([['Home', `${SITE_URL}/`], ['About', base.url]]),
      ],
    }
  }
  if (route.kind === 'project') {
    const p = route.project
    const isPaper = p.type === 'Research paper'
    return {
      ...base,
      title: `${p.shortTitle || p.title} | ${person.name}`,
      description: p.summary,
      type: 'article',
      jsonld: [
        {
          '@type': isPaper ? 'ScholarlyArticle' : 'CreativeWork',
          name: p.title,
          headline: p.title,
          description: p.summary,
          url: base.url,
          ...(p.year ? { dateCreated: p.year.slice(0, 4) } : {}),
          genre: p.type,
          creator: { '@id': personId },
          ...(isPaper ? { author: [{ '@type': 'Person', name: 'Padamchitt Saxena' }, { '@id': personId }] } : {}),
          citation: p.sources.map((s) => s.href),
          isPartOf: { '@id': `${SITE_URL}/#site` },
        },
        crumbs([['Home', `${SITE_URL}/`], ['Work', `${SITE_URL}/#work`], [p.shortTitle || p.title, base.url]]),
      ],
    }
  }
  return {
    ...base,
    title: `Page not found | ${person.name}`,
    description: 'This page does not exist.',
    noindex: true,
    jsonld: [],
  }
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function headTags(route) {
  const m = meta(route)
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    m.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${m.url}">`,
    `<meta property="og:type" content="${m.type}">`,
    `<meta property="og:site_name" content="${esc(person.name)}">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${m.url}">`,
    `<meta property="og:image" content="${m.image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}">`,
    '<meta property="og:locale" content="en_IN">',
    '<meta name="twitter:card" content="summary_large_image">',
  ]
  if (m.jsonld.length) {
    const graph = { '@context': 'https://schema.org', '@graph': m.jsonld }
    tags.push(`<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}
