// Placeholder illustrations shown until real images are added in src/content.ts.
const C = {
  canvas: '#F7F8FC', white: '#FFFFFF', ink: '#171923', cobalt: '#4458E8',
  peri: '#A9B4FF', lav: '#E9EAFE', muted: '#777D8C', line: '#E3E6EF',
}
const svg = { preserveAspectRatio: 'xMidYMid slice', className: 'block size-full', 'aria-hidden': true } as const

export function PortraitArt() {
  return (
    <svg viewBox="0 0 400 500" {...svg}>
      <rect width="400" height="500" fill={C.lav} />
      <path d="M133 0v500M267 0v500M0 167h400M0 333h400" stroke={C.peri} strokeOpacity=".6" />
      <path d="M28 72V28h44M372 72V28h-44M28 428v44h44M372 428v44h-44" fill="none" stroke={C.cobalt} strokeWidth="2.5" />
      <rect x="160" y="210" width="80" height="80" fill="none" stroke={C.cobalt} strokeWidth="1.5" />
      <path d="M200 192v26M200 282v26M142 250h26M232 250h26" stroke={C.cobalt} strokeWidth="1.5" />
    </svg>
  )
}

export function AboutArt() {
  return (
    <svg viewBox="0 0 300 400" {...svg}>
      <defs><pattern id="about-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill={C.peri} /></pattern></defs>
      <rect width="300" height="400" fill={C.white} />
      <rect width="300" height="400" fill="url(#about-dots)" opacity=".75" />
      <rect x="62" y="86" width="176" height="228" fill={C.lav} />
      <circle cx="150" cy="200" r="62" fill="none" stroke={C.cobalt} strokeWidth="1.5" />
      <path d="M62 200h176M150 86v228" stroke={C.cobalt} strokeOpacity=".35" />
    </svg>
  )
}

export function DashboardArt() {
  return (
    <svg viewBox="0 0 640 400" {...svg}>
      <rect width="640" height="400" fill={C.white} />
      <rect width="132" height="400" fill={C.canvas} />
      <path d="M132 0v400" stroke={C.line} />
      <rect x="22" y="24" width="28" height="28" rx="7" fill={C.cobalt} />
      {[78, 108, 138, 168, 198].map((y, i) => <rect key={y} x="22" y={y} width={i === 0 ? 88 : 72 - i * 6} height="8" rx="4" fill={i === 0 ? C.cobalt : C.line} />)}
      <rect x="156" y="28" width="150" height="14" rx="7" fill={C.ink} />
      <rect x="156" y="50" width="96" height="8" rx="4" fill={C.line} />
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(${156 + i * 124} 80)`}>
          <rect width="112" height="70" rx="8" fill={C.canvas} stroke={C.line} />
          <rect x="14" y="16" width="44" height="7" rx="3.5" fill={C.peri} />
          <rect x="14" y="36" width={56 - i * 10} height="16" rx="4" fill={C.ink} />
        </g>
      ))}
      <g transform="translate(156 172)">
        {Array.from({ length: 35 }, (_, k) => {
          const col = k % 7, row = Math.floor(k / 7), v = (col * 3 + row * 5) % 7
          return <rect key={k} x={col * 36} y={row * 36} width="28" height="28" rx="5" fill={v === 0 ? C.lav : v < 3 ? C.peri : C.cobalt} opacity={v === 0 ? 1 : 0.35 + v / 10} />
        })}
      </g>
      <g transform="translate(560 250)">
        <circle r="46" fill="none" stroke={C.lav} strokeWidth="14" />
        <circle r="46" fill="none" stroke={C.cobalt} strokeWidth="14" strokeDasharray="210 289" strokeLinecap="round" transform="rotate(-90)" />
      </g>
    </svg>
  )
}

export function ScoreboardArt() {
  const chart = [[0, 96], [40, 88], [80, 92], [120, 70], [160, 74], [200, 52], [240, 58], [280, 34], [320, 40]]
  const panel = { fill: C.canvas, fillOpacity: 0.04, stroke: C.canvas, strokeOpacity: 0.12 }
  return (
    <svg viewBox="0 0 640 400" {...svg}>
      <rect width="640" height="400" fill={C.ink} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 40} 0V400`} stroke={C.canvas} strokeOpacity=".05" />)}
      <rect x="32" y="32" width="372" height="132" rx="10" {...panel} />
      {[0, 1].map(r => (
        <g key={r} transform={`translate(58 ${72 + r * 56})`}>
          <circle r="13" fill={r ? C.peri : C.cobalt} />
          <rect x="26" y="-6" width={r ? 74 : 96} height="12" rx="6" fill={C.canvas} fillOpacity={r ? 0.35 : 0.75} />
          <rect x="262" y="-11" width="62" height="22" rx="5" fill={C.canvas} fillOpacity={r ? 0.3 : 0.9} />
        </g>
      ))}
      {['c', 'o', 'p', 'c', 'o', 'c'].map((t, i) => <circle key={i} cx={50 + i * 40} cy="202" r="13" fill={t === 'c' ? C.cobalt : t === 'p' ? C.peri : 'none'} stroke={C.canvas} strokeOpacity={t === 'o' ? 0.25 : 0} />)}
      <rect x="32" y="240" width="372" height="128" rx="10" {...panel} />
      <g transform="translate(56 256)">
        <polyline points={chart.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke={C.cobalt} strokeWidth="3" strokeLinejoin="round" />
        <polyline points={chart.map(([x, y]) => `${x},${Math.min(100, y + 14)}`).join(' ')} fill="none" stroke={C.peri} strokeWidth="2" strokeDasharray="5 6" />
      </g>
      <rect x="428" y="32" width="180" height="336" rx="10" {...panel} />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(448 ${60 + i * 44})`}>
          <rect width="22" height="22" rx="5" fill={i === 0 ? C.cobalt : C.canvas} fillOpacity={i === 0 ? 1 : 0.08} />
          <rect x="34" y="3" width={90 - (i % 3) * 18} height="7" rx="3.5" fill={C.canvas} fillOpacity=".6" />
          <rect x="34" y="15" width={56 - (i % 2) * 14} height="5" rx="2.5" fill={C.canvas} fillOpacity=".22" />
        </g>
      ))}
    </svg>
  )
}

export function HardwareArt() {
  return (
    <svg viewBox="0 0 400 500" {...svg}>
      <rect width="400" height="500" fill={C.lav} />
      <circle cx="200" cy="250" r="190" fill="none" stroke={C.peri} strokeDasharray="2 8" />
      <g transform="translate(200 240) rotate(-12)">
        <rect x="-120" y="-160" width="240" height="320" rx="18" fill={C.white} stroke={C.peri} strokeWidth="2" />
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-84 + i * 24} cy="-136" r="5" fill="none" stroke={C.peri} strokeWidth="2" />)}
        <path d="M-56 -30H-92V-100M56 -20H92V-96M-20 56V112H-80M20 56V128H84M-56 24H-100" fill="none" stroke={C.cobalt} strokeWidth="2.5" strokeLinecap="round" />
        {[[-92, -100], [92, -96], [-80, 112], [84, 128], [-100, 24]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill={C.cobalt} />)}
        <rect x="-56" y="-56" width="112" height="112" rx="10" fill={C.ink} />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} fill={C.muted}>
            <rect x={-46 + i * 17} y="-64" width="6" height="8" rx="1" />
            <rect x={-46 + i * 17} y="56" width="6" height="8" rx="1" />
            <rect x="-64" y={-46 + i * 17} width="8" height="6" rx="1" />
            <rect x="56" y={-46 + i * 17} width="8" height="6" rx="1" />
          </g>
        ))}
        <rect x="-28" y="-28" width="56" height="56" rx="5" fill="none" stroke={C.peri} strokeWidth="2" />
      </g>
    </svg>
  )
}

export function SensorArt() {
  return (
    <svg viewBox="0 0 300 300" {...svg}>
      <rect width="300" height="300" fill={C.white} />
      <path d="M150 10V250M30 124H270" stroke={C.line} />
      {[108, 82, 56].map((r, i) => <circle key={r} cx="150" cy="124" r={r} fill="none" stroke={i % 2 ? C.peri : C.cobalt} strokeOpacity=".7" strokeDasharray={i === 0 ? '3 6' : undefined} />)}
      <circle cx="150" cy="124" r="22" fill={C.cobalt} />
      <path d="M20 262c30 0 35-26 60-26s30 48 60 26 40-32 65-10 45 18 75-2" fill="none" stroke={C.cobalt} strokeWidth="2.5" />
    </svg>
  )
}

export function SketchArt() {
  return (
    <svg viewBox="0 0 300 300" {...svg}>
      <rect width="300" height="300" fill={C.cobalt} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 25} 0V300M0 ${i * 25}H300`} stroke={C.white} strokeOpacity=".1" />)}
      <g fill="none" stroke={C.white} strokeWidth="2" strokeLinejoin="round">
        <path d="M150 62 240 112 150 162 60 112Z" />
        <path d="M60 112v62l90 50 90-50v-62M150 162v62" />
      </g>
      <circle cx="150" cy="111" r="16" fill="none" stroke={C.white} strokeDasharray="3 4" />
      <path d="M44 120v56M38 120h12M38 176h12" stroke={C.peri} strokeWidth="1.5" />
    </svg>
  )
}

export function TerminalArt() {
  return (
    <svg viewBox="0 0 640 440" {...svg}>
      <rect width="640" height="440" fill={C.ink} />
      {[150, 230, 110, 270, 190, 90].map((w, i) => (
        <g key={i} transform={`translate(36 ${44 + i * 34})`}>
          <path d="M0 -6 7 0 0 6" fill="none" stroke={i % 2 ? C.muted : C.peri} strokeWidth="2" />
          <rect x="20" y="-4" width={w} height="8" rx="4" fill={C.canvas} fillOpacity={i % 2 ? 0.18 : 0.5} />
          {i % 3 === 0 && <rect x={30 + w} y="-4" width={w / 3} height="8" rx="4" fill={C.peri} fillOpacity=".7" />}
        </g>
      ))}
      <rect x="156" y="207" width="10" height="16" fill={C.peri} className="animate-blink" />
      <g transform="translate(36 258)">
        <rect width="330" height="146" rx="8" fill="none" stroke={C.canvas} strokeOpacity=".15" />
        <rect x="16" y="16" width="96" height="8" rx="4" fill={C.peri} />
        {[0, 1, 2, 3].map(i => (
          <g key={i} transform={`translate(8 ${40 + i * 24})`}>
            {i === 1 && <rect width="314" height="20" rx="4" fill={C.cobalt} />}
            <rect x="10" y="7" width={150 - i * 18} height="6" rx="3" fill={C.canvas} fillOpacity={i === 1 ? 0.95 : 0.35} />
          </g>
        ))}
      </g>
      <g transform="translate(400 44)">
        <rect width="204" height="360" rx="8" fill={C.canvas} fillOpacity=".03" stroke={C.canvas} strokeOpacity=".15" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`translate(16 ${28 + i * 40})`}>
            <rect width="60" height="6" rx="3" fill={C.canvas} fillOpacity=".3" />
            <rect x="110" width="62" height="6" rx="3" fill={i % 3 === 0 ? C.peri : C.canvas} fillOpacity={i % 3 === 0 ? 0.8 : 0.18} />
            <path d="M0 20H172" stroke={C.canvas} strokeOpacity=".08" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function MatrixArt() {
  const n = 12
  return (
    <svg viewBox="0 0 360 360" {...svg}>
      <rect width="360" height="360" fill={C.white} />
      <g transform="translate(48 30)">
        {Array.from({ length: n * n }, (_, k) => {
          const i = Math.floor(k / n), j = k % n
          const v = i === j ? 1 : ((i * j + i + j) % 7) / 7
          return <rect key={k} x={j * 24} y={i * 24} width="22" height="22" rx="2" fill={v > 0.7 ? C.cobalt : v > 0.35 ? C.peri : C.lav} fillOpacity={0.4 + v * 0.6} />
        })}
      </g>
      {Array.from({ length: n }, (_, i) => <rect key={i} x="24" y={38 + i * 24} width="14" height="4" rx="2" fill={C.line} />)}
    </svg>
  )
}

export function GraphArt() {
  const nodes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2
    const r = i % 2 ? 122 : 94
    return [180 + Math.cos(a) * r, 168 + Math.sin(a) * r]
  })
  const edges: [number, number][] = []
  nodes.forEach((_, a) => nodes.forEach((__, b) => { if (b > a && ((a * b + a + b) % 5 === 0 || b === a + 1)) edges.push([a, b]) }))
  return (
    <svg viewBox="0 0 360 360" {...svg}>
      <rect width="360" height="360" fill={C.lav} />
      <circle cx="180" cy="168" r="140" fill="none" stroke={C.peri} strokeDasharray="2 6" />
      {edges.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={C.cobalt} strokeOpacity=".35" />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 9 : 6} fill={i % 4 === 0 ? C.cobalt : C.white} stroke={C.cobalt} strokeWidth="1.5" />)}
    </svg>
  )
}

export function CertificateArt() {
  return (
    <svg viewBox="0 0 320 200" {...svg}>
      <rect width="320" height="200" fill={C.lav} />
      <g transform="translate(160 92) rotate(-4)">
        <rect x="-100" y="-66" width="200" height="132" rx="4" fill={C.white} stroke={C.peri} />
        <rect x="-88" y="-54" width="176" height="108" rx="2" fill="none" stroke={C.peri} strokeOpacity=".6" />
        <rect x="-60" y="-34" width="120" height="8" rx="4" fill={C.ink} fillOpacity=".8" />
        <rect x="-40" y="-16" width="80" height="5" rx="2.5" fill={C.line} />
        <rect x="-50" y="-4" width="100" height="5" rx="2.5" fill={C.line} />
        <path d="M-70 34h60" stroke={C.muted} />
        <circle cx="56" cy="30" r="14" fill={C.cobalt} />
      </g>
    </svg>
  )
}
