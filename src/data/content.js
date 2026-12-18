// Every fact on the site lives here, so pages, structured data, sitemap and
// llms.txt all read from one source. Each fact is traceable to a public page
// listed in `sources`. Do not add claims that are not in those sources.

export const SITE_URL = (
  import.meta.env?.VITE_SITE_URL || 'https://profsrikar.vercel.app'
).replace(/\/$/, '')

export const UPDATED = '2026-12-18'
export const UPDATED_LABEL = 'December 2026'

export const person = {
  name: 'Srikar A V R',
  altNames: ['Srikar AVR', 'Prof. Srikar A V R', 'Dr Srikar A V R'],
  role: 'Assistant Professor',
  department: 'Department of Design',
  institution: 'Indian Institute of Technology Hyderabad',
  institutionShort: 'IIT Hyderabad',
  email: 'srikaravr@des.iith.ac.in',
  phone: '+91\u00a040\u00a02359\u00a06409',
  phoneHref: 'tel:+914023596409',
  office: [
    'Room C-308/A, Academic Block C',
    'Indian Institute of Technology Hyderabad',
    'Kandi, Sangareddy 502284',
    'Telangana, India',
  ],
  portrait: '/images/srikar-avr.jpg',
  portraitWebp: '/images/srikar-avr.webp',
  summary:
    'Architect and industrial designer. Assistant Professor in the Department of Design at IIT Hyderabad, where he leads DSSI Labs (Design for Social and Spatial Impact).',
  profiles: [
    { label: 'IIT Hyderabad faculty page', href: 'https://iith.ac.in/des/srikaravr/' },
    { label: 'Department of Design profile', href: 'https://design.iith.ac.in/?p=559' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Srikar_Avr' },
  ],
}

export const education = [
  {
    degree: 'Postgraduate programme in Product Design',
    school: 'National Institute of Design (NID), India',
  },
  {
    degree: "Master's in Strategic Design and Innovation",
    school: 'Politecnico di Milano, Italy',
  },
  {
    degree: 'Architecture',
    school: 'Member, Council of Architecture (CoA), India',
  },
]

export const industry = {
  years: 13,
  ledAt: ['Kohler', 'DuPont', 'Godrej', 'Nokia'],
  consultedFor: ['Herman Miller', 'Steelcase'],
  areas: [
    'Research and development',
    'Design and innovation',
    'Advanced materials in design',
    'Corporate social responsibility',
    'Sustainability',
    'Analytics',
    'Workplace strategy',
  ],
}

export const workedWith = [
  'Kohler',
  'DuPont',
  'Godrej',
  'Nokia',
  'Herman Miller',
  'Steelcase',
  'Microsoft India',
  'Blue Blocks School',
  'Ubon Ratchathani University',
]

export const memberships = [
  { short: 'CoA', long: 'Council of Architecture' },
  { short: 'WDO', long: 'World Design Organization' },
  { short: 'IADRA', long: null },
  { short: 'CII', long: 'Confederation of Indian Industry' },
]

export const recognition = [
  'Nominated India design ambassador for Scandinavia (Norway and Sweden), representing Godrej for its work in healthcare design innovation.',
  'He and his teams have received several national and international design awards.',
  'Visiting faculty at design and architecture schools in India and abroad.',
]

export const focusGroups = [
  {
    title: 'Products and systems',
    items: ['Product design', 'Industrial design', 'Furniture design', 'System design', 'Design innovation'],
  },
  {
    title: 'People and places',
    items: ['Workplace design', 'Ethnography', 'Health and society', 'Transportation'],
  },
  {
    title: 'Materials and making',
    items: ['Advanced materials', 'Materials and processes', 'Additive manufacturing', 'Rapid prototyping'],
  },
  {
    title: 'Emerging questions',
    items: ['Virtual and augmented reality', 'Climate change'],
  },
]

export const lab = {
  name: 'DSSI Labs',
  full: 'Design for Social and Spatial Impact',
  founded: 2021,
  text: 'Founded in 2021 in the Department of Design at IIT Hyderabad, DSSI Labs takes on design-led work in the social and spatial side of the built environment. Its projects so far span learning spaces for children, a heritage exhibition in Thailand and service design for a large workplace move.',
}

export const projects = [
  {
    slug: 'space-lab',
    title: 'Space Lab',
    client: 'Blue Blocks School, Hyderabad',
    year: '2023',
    type: 'Learning space',
    plate: 'space',
    summary:
      'A space science lab for a Montessori school, designed with its own seventh and eighth graders. It opened on the evening Chandrayaan-3 landed on the Moon.',
    facts: [
      ['Partner', 'Blue Blocks School, Hyderabad'],
      ['Opened', '23 August 2023'],
      ['Role', 'Led the design, DSSI Labs, IIT Hyderabad'],
      ['Type', 'Learning space for children'],
    ],
    body: [
      'Blue Blocks is a Montessori school in Hyderabad. Srikar led the design of its space lab with a team from IIT Hyderabad, and the school’s own seventh and eighth graders played an integral part in the design process.',
      'The lab opened on 23 August 2023, timed to Chandrayaan-3’s landing. As the Vikram lander touched down at 6:04 pm IST, a prototype lander came down inside the lab, and students drove a model of the Pragyan rover in a live simulation.',
      'The aim was new teaching tools for space science, made with the people who would use them.',
    ],
    quote: {
      text: 'This collaboration was a successful and participatory approach across teams…',
      by: 'Srikar A V R, quoted in Education21, August 2023',
    },
    sources: [
      {
        label: 'Education21, 23 August 2023',
        href: 'https://education21.in/hyderabads-blue-blocks-school-inaugurates-space-coinciding-with-chandrayaan-3-on-aug-23/',
      },
      {
        label: 'PR Newswire, 24 August 2023',
        href: 'https://www.prnewswire.com/in/news-releases/blue-blocks-school-celebrates-successful-inauguration-of-innovative-space-lab-301908841.html',
      },
      {
        label: 'Design and Innovation @IITH, Vol. 6 Issue 3, 2024',
        href: 'https://iith.ac.in/assets/newsletters/Issue-20.pdf',
      },
    ],
  },
  {
    slug: 'hindu-art-and-architecture',
    title: 'Hindu Art and Architecture: From South India to Southeast Asia',
    shortTitle: 'From South India to Southeast Asia',
    client: 'National Museum of Ubon Ratchathani, Thailand',
    year: '2024–2025',
    type: 'Research and exhibition',
    plate: 'temple',
    summary:
      'Field documentation of temples in South India and the lower Mekong region, which grew into a month-long phygital exhibition in Thailand.',
    facts: [
      ['Partners', 'Ubon Ratchathani University; National Museum of Ubon Ratchathani'],
      ['Exhibition', 'February 2025, National Museum of Ubon Ratchathani'],
      ['Role', 'Led the IIT Hyderabad research team'],
      ['Regions', 'South India, Thailand, Laos, Cambodia, Vietnam'],
    ],
    body: [
      'Indian architecture is usually taught within today’s national borders. Srikar’s research argues for a wider frame, the Indosphere described by the linguist James Matisoff in 1990, so that students learn from examples across the whole region the tradition shaped.',
      'The work began with design documentation of temple sites in South India and the lower Mekong region, covering Thailand, Laos, Cambodia and Vietnam. In 2024 he ran a workshop on Indian architecture and design at Ubon Ratchathani University, where students produced bicultural designs that explored the meaning of temple building in both digital and physical form.',
      'In February 2025 the National Museum of Ubon Ratchathani opened a month-long exhibition, “Hindu Art and Architecture: From South India to Southeast Asia”. It drew on research from Ubon Ratchathani University, led by Dr. Lalida Boonmee, and from IIT Hyderabad, led by Srikar, together with the museum.',
      'In June 2025 he returned to the university to work on preserving historic sites in the Isan region. The team met India’s Ambassador to Thailand, Nagesh Singh, and presented a replica of an Ardhanareeswara statue.',
    ],
    images: [
      {
        src: '/images/thailand-embassy.jpg',
        webp: '/images/thailand-embassy.webp',
        width: 850,
        height: 494,
        alt: 'The IIT Hyderabad design team in a meeting with Ambassador Nagesh Singh, seated at a long table in front of Indian flags.',
        caption: 'Meeting with Ambassador Nagesh Singh, June 2025.',
      },
      {
        src: '/images/thailand-statue.jpg',
        webp: '/images/thailand-statue.webp',
        width: 534,
        height: 468,
        alt: 'Srikar A V R stands beside colleagues as a replica statue is handed over in front of Indian flags.',
        caption: 'Presenting the Ardhanareeswara replica, June 2025.',
      },
    ],
    imageCredit: 'Photographs: Department of Design, IIT Hyderabad.',
    sources: [
      {
        label: 'Department of Design, IIT Hyderabad, 6 June 2025',
        href: 'https://design.iith.ac.in/works/the-department-of-design-iit-hyderabad-join-cultural-exchange-in-thailand/',
      },
      {
        label: 'Design and Innovation @IITH, Vol. 6 Issue 3, 2024',
        href: 'https://iith.ac.in/assets/newsletters/Issue-20.pdf',
      },
    ],
  },
  {
    slug: 'biomimicry-hive',
    title: 'Biomimicry Hive',
    client: 'Blue Blocks School, Hyderabad',
    year: '2022',
    type: 'Learning space',
    plate: 'hive',
    summary:
      'A hexagonal room where primary school children study how nature solves problems. Its form takes after a beehive.',
    facts: [
      ['Partner', 'Blue Blocks School, Hyderabad'],
      ['Opened', 'April 2022'],
      ['Role', 'Designed the space with the Blue Blocks team'],
      ['Type', 'Learning space for children'],
    ],
    body: [
      'Blue Blocks set out to teach biomimicry to its youngest students: looking at how plants and animals work, and using that to think about problems now and in the future.',
      'Srikar worked with the school’s team to design the room. A beehive was the inspiration for the hexagonal space.',
      'It is one of several labs his team has made for the school, alongside the Space Lab and a drone lab, which IIT Hyderabad describes as the first of their kind for children in the Montessori system in India.',
    ],
    sources: [
      {
        label: 'PR Newswire (ANI), April 2022',
        href: 'https://www.prnewswire.com/in/news-releases/blue-blocks-school-launches-first-of-its-kind-biomimicry-lab-for-its-students-805814036.html',
      },
      {
        label: 'Design and Innovation @IITH, Vol. 6 Issue 3, 2024',
        href: 'https://iith.ac.in/assets/newsletters/Issue-20.pdf',
      },
    ],
  },
  {
    slug: 'workplace-change-microsoft',
    title: 'Workplace change for Microsoft India',
    shortTitle: 'Workplace change, Microsoft India',
    client: 'Microsoft India, Hyderabad, with AWA, London',
    year: null,
    type: 'Service design',
    plate: 'blueprint',
    summary:
      'A service design to help employees from several sites move into Microsoft India’s headquarters in Hyderabad.',
    facts: [
      ['Client', 'Microsoft India, Hyderabad'],
      ['Partner', 'AWA, London'],
      ['Role', 'Service design for change management'],
      ['Type', 'Service design, workplace strategy'],
    ],
    body: [
      'As Microsoft brought its Hyderabad teams together under a single workplace strategy, employees from several sites had to move into the India headquarters.',
      'Working with AWA, a workplace consultancy in London, Srikar developed a service design for managing that change: mapping the move as a service and putting it into practice so the transition was easier for the people making it.',
    ],
    sources: [
      {
        label: 'Design and Innovation @IITH, Vol. 6 Issue 3, 2024',
        href: 'https://iith.ac.in/assets/newsletters/Issue-20.pdf',
      },
    ],
  },
  {
    slug: 'construction-workers',
    title: 'Looking beyond human-centred design for construction workers in India',
    shortTitle: 'Design for construction workers',
    client: 'European Academy of Design, 15th International Conference',
    year: '2023',
    type: 'Research paper',
    plate: 'scaffold',
    summary:
      'A qualitative study of migrant construction workers in Delhi, and of how technology could support their health and wellbeing on site.',
    facts: [
      ['Authors', 'Padamchitt Saxena, Srikar A V R'],
      ['Venue', 'EAD 2023, “What Got Us Here, Won’t Get Us There”'],
      ['Dates', '16–20 October 2023'],
      ['Keywords', 'Construction workers, quality of life, technological aid, design thinking'],
    ],
    body: [
      'Construction employs more people in India than any other single sector, and Delhi alone counts around 1.1 million construction workers. Many are migrants who arrive without formal training, and face unsafe sites, poor housing, illness, harassment and no social security.',
      'With Padamchitt Saxena, also at IIT Hyderabad, Srikar studied these conditions and asked how technology might help workers stay healthy on the job. Among the options the paper looks at are augmented and virtual reality for training and guidance on site.',
      'It was presented at the 15th International Conference of the European Academy of Design in October 2023.',
    ],
    citation:
      'Saxena, P., & A V R, S. (2023). Looking beyond Human Centred Design approach for bettering lives of Construction Workers in India. In Proceedings of the 15th International Conference of the European Academy of Design (EAD 2023).',
    sources: [
      {
        label: 'Full paper (PDF), EAD 2023 proceedings',
        href: 'https://pdf.blucher.com.br/designproceedings/ead2023/3SON_Paper_20Padamchitt%20Saxena%20et%20al.pdf',
      },
    ],
  },
]

export const publications = [
  {
    year: '2023',
    title: 'Looking beyond Human Centred Design approach for bettering lives of Construction Workers in India',
    authors: 'Padamchitt Saxena, Srikar A V R',
    venue: '15th International Conference of the European Academy of Design (EAD 2023)',
    href: 'https://pdf.blucher.com.br/designproceedings/ead2023/3SON_Paper_20Padamchitt%20Saxena%20et%20al.pdf',
    slug: 'construction-workers',
  },
  {
    year: '2024',
    title: 'A Journey of Design Innovations at DSSI Labs',
    authors: 'Srikar A V R',
    venue: 'Design and Innovation @IITH, Vol. 6 Issue 3 (Jul–Sep 2024)',
    href: 'https://iith.ac.in/assets/newsletters/Issue-20.pdf',
  },
]

export const nav = [
  { href: '/#work', label: 'Work' },
  { href: '/about/', label: 'About' },
  { href: '/#lab', label: 'Lab' },
  { href: '/#contact', label: 'Contact' },
]

export function projectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}
