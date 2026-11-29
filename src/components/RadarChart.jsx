// simple svg radar chart, values are from 0 to 10
function RadarChart({ labels, series, size = 260 }) {
  const center = size / 2
  // leave room around the chart so the labels are not cut
  const radius = size / 2 - 60

  // position of a point on the chart
  function point(index, value) {
    const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2
    const r = (value / 10) * radius
    return [center + Math.cos(angle) * r, center + Math.sin(angle) * r]
  }

  const rings = [2.5, 5, 7.5, 10]

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
      {/* background rings */}
      {rings.map((ring) => (
        <polygon
          key={ring}
          points={labels.map((_, i) => point(i, ring).join(',')).join(' ')}
          fill="none"
          stroke="rgba(240,230,210,0.15)"
        />
      ))}
      {/* lines from the center */}
      {labels.map((_, i) => {
        const [x, y] = point(i, 10)
        return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="rgba(240,230,210,0.15)" />
      })}
      {/* one shape for each champion */}
      {series.map((s, idx) => (
        <polygon
          key={idx}
          points={s.values.map((v, i) => point(i, v).join(',')).join(' ')}
          fill={s.color}
          fillOpacity="0.25"
          stroke={s.color}
          strokeWidth="2"
          style={{ transition: 'all 0.4s' }}
        />
      ))}
      {/* labels */}
      {labels.map((label, i) => {
        const [x, y] = point(i, 13.5)
        return (
          <text key={label} x={x} y={y} fill="#c8aa6e" fontSize="11" textAnchor="middle" dominantBaseline="middle">
            {label}
          </text>
        )
      })}
    </svg>
  )
}

export default RadarChart
