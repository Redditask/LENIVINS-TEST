import styles from './TrafficChart.module.scss'

type TrafficChartProps = {
  months: { label: string, warm: number }[]
  selected: number
  onSelect: (index: number) => void
}

function layerPath(index: number) {
  return [
    `M-10 ${88 + index * 1.3}`,
    `C38 ${70 + index * 2.7} 58 ${28 + index * 4} 110 ${15 + index * 1.8}`,
    'V120 H-10 Z',
  ].join(' ')
}

export function TrafficChart({ months, selected, onSelect }: TrafficChartProps) {
  const values = months.map(month => month.warm)
  const minimum = Math.min(...values)
  const range = Math.max(...values) - minimum || 1

  // SVG и кнопки используют одну шкалу от 0 до 100 с полями для подписей.
  const points = months.map(({ warm, label }, index) => ({
    label,
    warm,
    x: 14 + 72 * index / (months.length - 1),
    y: 76 - 53 * (warm - minimum) / range,
  }))
  const line = points.map(({ x, y }) => `L${x} ${y}`).join(' ')
  const curve = `M-10 87 ${line} Q94 15 110 11`

  return (
    <div className={styles.plot} role="group" aria-label="Тёплые контакты в день">
      <div className={styles.caption}>Тёплые контакты в день</div>

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="glass" x2="0" y2="1">
            <stop stopColor="#80eaff" />
            <stop offset=".18" stopColor="#207aff" />
            <stop offset=".63" stopColor="#102d99" />
            <stop offset="1" stopColor="#080e1d" />
          </linearGradient>
          <linearGradient id="edge">
            <stop stopColor="#1c57de" />
            <stop offset=".55" stopColor="#8fcaff" />
            <stop offset=".84" stopColor="white" />
            <stop offset="1" stopColor="#62dbff" />
          </linearGradient>
        </defs>

        <path d={curve + ' V110 H-10 Z'} fill="url(#glass)" />
        {Array.from({ length: 26 }, (_, index) => (
          <path
            key={index}
            d={layerPath(index)}
            fill="#060d21"
            fillOpacity=".095"
            stroke="#8bd3ff"
            strokeOpacity=".17"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          d={curve}
          className={styles.edge}
          fill="none"
          stroke="url(#edge)"
          vectorEffect="non-scaling-stroke"
          strokeWidth="2"
        />
      </svg>

      {points.map(({ x, y, warm, label }, index) => (
        <button
          key={label}
          aria-pressed={selected === index}
          style={{ left: x + '%', top: y + '%' }}
          onClick={() => onSelect(index)}
        >
          <span>{warm}</span>
          <i />
          <em>{label}</em>
        </button>
      ))}
    </div>
  )
}
