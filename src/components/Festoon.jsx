// A string of festoon bulbs drawn in SVG. On first load the bulbs switch on
// one after another (the site's one orchestrated motion moment).
const W = 1200
const COUNT = 19

function point(t, y0, y1, sag) {
  return [W * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)]
}

export default function Festoon({ y0 = 18, y1 = 30, sag = 70, className = '' }) {
  const steps = 60
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const [x, y] = point(i / steps, y0, y1, sag)
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  const bulbs = Array.from({ length: COUNT }, (_, i) => point((i + 1) / (COUNT + 1), y0, y1, sag))

  return (
    <svg className={`festoon ${className}`} viewBox={`0 0 ${W} 160`} preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="glass" cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset=".45" stopColor="#ffc35a" />
          <stop offset="1" stopColor="#ff9a2e" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#ffb54a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb54a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={d} className="festoon__wire" />
      {bulbs.map(([x, y], i) => (
        <g key={i} className="festoon__bulb" style={{ '--i': i }} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <line x1="0" y1="0" x2="0" y2="10" className="festoon__drop" />
          <rect x="-4" y="9" width="8" height="8" rx="1.5" className="festoon__socket" />
          <circle cx="0" cy="34" r="34" fill="url(#halo)" className="festoon__halo" />
          <ellipse cx="0" cy="27" rx="8" ry="10" className="festoon__glass-off" />
          <ellipse cx="0" cy="27" rx="8" ry="10" fill="url(#glass)" className="festoon__glass" />
        </g>
      ))}
    </svg>
  )
}
