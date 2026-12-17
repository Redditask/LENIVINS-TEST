import { useState } from 'react'

import { Choice } from '../Choice/Choice'
import styles from './SalesFunnel.module.scss'

const segments = ['Тёплые', 'Горячие'] as const
type Segment = (typeof segments)[number]

const stages = [
  { label: 'На входе', Тёплые: 100, Горячие: 100 },
  { label: 'Начали диалог', Тёплые: 64, Горячие: 82 },
  { label: 'Заказ или аванс', Тёплые: 18, Горячие: 61 },
  { label: 'Полная оплата', Тёплые: 7, Горячие: 43 },
]

const payments = stages[stages.length - 1]
const ratio = (payments.Горячие / payments.Тёплые).toLocaleString('ru', {
  maximumFractionDigits: 1,
})

function stageShape(current: number, next: number) {
  const top = (100 - current) / 2
  const bottom = (100 - next) / 2

  return `polygon(${top}% 0, ${100 - top}% 0, ${100 - bottom}% 100%, ${bottom}% 100%)`
}

export function SalesFunnel() {
  const [segment, setSegment] = useState<Segment>('Тёплые')

  return (
    <section id="sales">
      <div className={styles.heading}>
        <h2>Воронка продаж</h2>
        <Choice
          label="Сегмент"
          options={segments}
          value={segment}
          onChange={setSegment}
        />
      </div>

      <div className={styles.funnel}>
        <div className={styles.stages}>
          {stages.map((stage, index) => {
            const count = stage[segment]
            const next = stages[index + 1]?.[segment] ?? count

            return (
              <div key={stage.label}>
                <i aria-hidden style={{ clipPath: stageShape(count, next) }} />
                <span>{stage.label}</span>
                <strong>{count}</strong>
              </div>
            )
          })}
        </div>

        <div className={styles.conversion} aria-live="polite">
          <span>Оплатили за 14 дней</span>
          <b key={segment}>{payments[segment]}%</b>
          <span>У горячих заявок конверсия <strong>в {ratio} раза выше</strong></span>
        </div>
      </div>
    </section>
  )
}
