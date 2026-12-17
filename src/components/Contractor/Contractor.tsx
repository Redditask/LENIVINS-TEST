import styles from './Contractor.module.scss'
import layout from '../../styles/Layout.module.scss'

const responseRates = [
  { label: 'За 15 минут', percent: 6 },
  { label: 'За 3 рабочих часа', percent: 34 },
  { label: 'Сначала отвечает бот', percent: 65 },
]

function Metrics({ items }: { items: [string, string][] }) {
  return (
    <dl className={styles.metrics}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Contractor() {
  return (
    <section id="service">
      <h2>Работа подрядчика</h2>

      <div className={layout.panel}>
        <div>
          <h3>Команда</h3>
          <Metrics items={[
            ['в штате', '12'],
            ['в смене в среднем', '9,2'],
          ]} />

          <details>
            <summary>День менеджера</summary>
            <Metrics items={[
              ['попыток звонка', '96'],
              ['сообщений', '118'],
              ['активность', '6,2 ч'],
              ['на линии с гудками', '128 мин'],
            ]} />
          </details>
        </div>

        <div>
          <h3>Скорость ответа</h3>
          <div className={styles.bars}>
            {responseRates.map(({ label, percent }) => (
              <div key={label}>
                <p>{label}<strong>{percent}%</strong></p>
                <div><i style={{ width: percent + '%' }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <details className={styles.peaks}>
        <summary>В дни запуска — до 690 контактов</summary>
        <Metrics items={[
          ['в среднем за день', '420'],
          ['пик горячих заявок', '86'],
          ['длится пик', '2 дня'],
        ]} />
      </details>
    </section>
  )
}
