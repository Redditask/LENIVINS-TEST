import { useState } from 'react'
import { ArrowDown } from 'lucide-react'

import { TrafficChart } from '../TrafficChart/TrafficChart'
import styles from './Overview.module.scss'

const months = [
  { label: 'Июнь', warm: 92, hot: 9 },
  { label: 'Июль', warm: 127, hot: 14 },
  { label: 'Август', warm: 176, hot: 18 },
]

function Header() {
  return (
    <header>
      <span>
        <svg width="29" height="24" viewBox="0 0 29 24" fill="currentColor" aria-hidden>
          <path d="M0 22 7 2h5L5 22zm8 0L15 2h5l-7 20zm8 0 7-20h5l-7 20z" />
        </svg>
        NovaSkill
      </span>

      <nav>
        <a href="#service">Подрядчик</a>
        <a href="#sales">Воронка</a>
        <a href="#team">Команда</a>
      </nav>

      <time>Июнь — август 2026</time>
    </header>
  )
}

export function Overview() {
  const [month, setMonth] = useState(months.length - 1)
  const { warm, hot } = months[month]

  return (
    <div className={styles.hero}>
      <Header />

      <div className={styles.intro}>
        <h1>Отдел продаж</h1>
        <p>64% контактов приходят <span>с 18:30 до 22:30</span></p>
        <a href="#decision">
          Показать рекомендацию <ArrowDown size={17} />
        </a>
      </div>

      <TrafficChart months={months} selected={month} onSelect={setMonth} />

      <div className={styles.kpi} aria-live="polite">
        <p><b key={warm}>{warm}</b>Тёплые контакты в день</p>
        <p><b key={hot}>{hot}</b>Горячие заявки в день</p>
        <p><b>8 ч 40 мин</b>Медиана первого касания за период</p>
      </div>
    </div>
  )
}
