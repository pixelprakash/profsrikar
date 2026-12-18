// Line drawings that stand in for project photography. Each one is drawn for
// its project (an orbit for the Space Lab, a beehive plan for the Hive...).
// They are decorative: the project title next to them carries the meaning.

const W = 800
const H = 600

function Space() {
  const stars = [
    [72, 64], [190, 120], [318, 52], [452, 98], [604, 40], [742, 126], [118, 262],
    [262, 228], [690, 250], [48, 420], [220, 520], [380, 470], [560, 560], [758, 470],
    [508, 186], [150, 360], [640, 330],
  ]
  return (
    <>
      <rect width={W} height={H} fill="var(--plate-space)" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.4} fill="#f3ead8" opacity={i % 2 ? 0.55 : 0.9} />
      ))}
      <g fill="none" stroke="#f3ead8" strokeWidth="1.5">
        <ellipse cx="250" cy="300" rx="190" ry="64" transform="rotate(-18 250 300)" opacity="0.55" />
        <ellipse cx="250" cy="300" rx="130" ry="40" transform="rotate(-18 250 300)" opacity="0.35" />
        <path d="M250 300 C 360 170, 520 160, 600 330" strokeDasharray="2 9" strokeLinecap="round" />
      </g>
      <circle cx="250" cy="300" r="34" fill="#f3ead8" />
      <circle cx="660" cy="520" r="190" fill="var(--plate-space-moon)" />
      <g fill="none" stroke="var(--plate-space)" strokeWidth="1.5" opacity="0.35">
        <circle cx="600" cy="440" r="18" />
        <circle cx="700" cy="400" r="11" />
        <circle cx="650" cy="480" r="7" />
      </g>
      {/* lander */}
      <g transform="translate(588 300)" fill="none" stroke="#f3ead8" strokeWidth="2" strokeLinejoin="round">
        <path d="M-18 0 H18 L12 -16 H-12 Z" fill="var(--plate-space)" />
        <path d="M-6 -16 V-26 H6 V-16" />
        <path d="M-16 0 L-26 16 M16 0 L26 16 M-30 16 H-22 M22 16 H30" strokeLinecap="round" />
      </g>
    </>
  )
}

function Temple() {
  // Left: stepped vimana of a South Indian temple. Right: a Khmer prang.
  const vimana = []
  for (let i = 0; i < 5; i++) {
    const w = 210 - i * 36
    const y = 470 - 60 - i * 34
    vimana.push(<rect key={i} x={250 - w / 2} y={y} width={w} height={34} />)
  }
  const prang = []
  for (let i = 0; i < 6; i++) {
    const w = 120 - i * 15
    const y = 470 - 70 - i * 36
    prang.push(<path key={i} d={`M${560 - w / 2} ${y + 36} Q ${560 - w / 2 + 4} ${y} ${560} ${y - 4} Q ${560 + w / 2 - 4} ${y} ${560 + w / 2} ${y + 36}`} />)
  }
  return (
    <>
      <rect width={W} height={H} fill="var(--plate-temple)" />
      <g fill="none" stroke="#f6e9dc" strokeWidth="2" strokeLinejoin="round">
        <line x1="40" y1="470" x2="760" y2="470" />
        {/* vimana base, tiers, dome */}
        <rect x="130" y="410" width="240" height="60" />
        <path d="M200 470 V430 H300 V470" />
        {vimana}
        <path d="M222 240 Q250 196 278 240 Z" />
        <line x1="250" y1="200" x2="250" y2="180" strokeLinecap="round" />
        {/* prang base and tiers */}
        <rect x="480" y="400" width="160" height="70" />
        <path d="M535 470 V428 Q560 408 585 428 V470" />
        {prang}
        <line x1="560" y1="180" x2="560" y2="150" strokeLinecap="round" />
        {/* the line of influence */}
        <path d="M250 170 C 330 70, 480 60, 560 140" strokeDasharray="2 9" strokeLinecap="round" />
      </g>
      <circle cx="250" cy="170" r="5" fill="#f6e9dc" />
      <circle cx="560" cy="140" r="5" fill="#f6e9dc" />
    </>
  )
}

function Hive() {
  const r = 46
  const h = Math.sqrt(3) * r
  const cells = []
  const filled = new Set(['5,3', '6,3', '5,4', '9,2', '3,6'])
  for (let col = -1; col < 13; col++) {
    for (let row = -1; row < 9; row++) {
      const cx = col * r * 1.5
      const cy = row * h + (col % 2 ? h / 2 : 0)
      const pts = []
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k
        pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
      }
      const key = `${col},${row}`
      cells.push(
        <polygon
          key={key}
          points={pts.join(' ')}
          fill={filled.has(key) ? 'var(--plate-hive-ink)' : 'none'}
          opacity={filled.has(key) ? 0.9 : 1}
        />,
      )
    }
  }
  return (
    <>
      <rect width={W} height={H} fill="var(--plate-hive)" />
      <g stroke="var(--plate-hive-ink)" strokeWidth="1.5" strokeLinejoin="round">{cells}</g>
    </>
  )
}

function Blueprint() {
  // Several sites converge, step by step, into one headquarters.
  const lanes = [150, 250, 350, 450]
  const sites = [120, 210, 300, 390, 480]
  return (
    <>
      <rect width={W} height={H} fill="var(--plate-blueprint)" />
      <g stroke="var(--plate-blueprint-ink)" strokeWidth="1" opacity="0.3" strokeDasharray="4 6">
        {lanes.map((y) => (
          <line key={y} x1="40" y1={y} x2="760" y2={y} />
        ))}
      </g>
      <g fill="none" stroke="var(--plate-blueprint-ink)" strokeWidth="1.75">
        {sites.map((y) => (
          <path key={y} d={`M124 ${y} C 300 ${y}, 380 300, 560 300`} />
        ))}
      </g>
      {sites.map((y) => (
        <rect key={y} x="88" y={y - 18} width="36" height="36" fill="var(--plate-blueprint)" stroke="var(--plate-blueprint-ink)" strokeWidth="1.75" />
      ))}
      {[300, 380, 460].map((x) => (
        <circle key={x} cx={x} cy={x === 300 ? 282 : 300} r="9" fill="var(--plate-accent)" />
      ))}
      <rect x="560" y="210" width="180" height="180" fill="var(--plate-blueprint-ink)" />
      <g stroke="var(--plate-blueprint)" strokeWidth="1.5">
        {[250, 290, 330].map((y) => (
          <line key={y} x1="590" y1={y} x2="710" y2={y} />
        ))}
      </g>
    </>
  )
}

function Scaffold() {
  const xs = [120, 250, 380, 510, 640]
  const ys = [120, 230, 340, 450]
  return (
    <>
      <rect width={W} height={H} fill="var(--plate-scaffold)" />
      <g stroke="var(--plate-scaffold-ink)" strokeWidth="3" strokeLinecap="round">
        {xs.map((x) => (
          <line key={x} x1={x} y1="80" x2={x} y2="520" />
        ))}
        {ys.map((y) => (
          <line key={y} x1="90" y1={y} x2="670" y2={y} />
        ))}
      </g>
      <g stroke="var(--plate-scaffold-ink)" strokeWidth="1.5" opacity="0.6">
        <line x1="120" y1="450" x2="250" y2="340" />
        <line x1="250" y1="340" x2="380" y2="230" />
        <line x1="380" y1="230" x2="510" y2="120" />
        <line x1="510" y1="450" x2="640" y2="340" />
      </g>
      <line x1="40" y1="520" x2="760" y2="520" stroke="var(--plate-scaffold-ink)" strokeWidth="2" />
      {/* a hard hat resting on the deck */}
      <g transform="translate(445 340)">
        <path d="M-40 0 A40 38 0 0 1 40 0 Z" fill="var(--plate-accent-warm)" />
        <rect x="-52" y="-2" width="104" height="9" fill="var(--plate-accent-warm)" />
        <line x1="0" y1="-38" x2="0" y2="-8" stroke="var(--plate-scaffold)" strokeWidth="2" opacity="0.6" />
      </g>
    </>
  )
}

const DRAWINGS = { space: Space, temple: Temple, hive: Hive, blueprint: Blueprint, scaffold: Scaffold }

export default function Plate({ kind, className = '' }) {
  const Drawing = DRAWINGS[kind] || Space
  return (
    <svg
      className={`plate ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <Drawing />
    </svg>
  )
}
