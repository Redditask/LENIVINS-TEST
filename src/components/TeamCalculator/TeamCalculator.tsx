import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'

import {
  baseline,
  calculateStaffing,
  dailyHours,
  daysPerWeek,
  hoursPerShift,
  minimumShift,
  reserves,
  schedules,
  type StaffingScenario,
} from '../../staffing'
import { Choice } from '../Choice/Choice'
import styles from './TeamCalculator.module.scss'
import layout from '../../styles/Layout.module.scss'

const minManagers = 4
const maxManagers = 14

const statusColors = {
  Дефицит: styles.danger,
  Баланс: styles.good,
  Резерв: styles.extra,
}

function StaffingResult({ scenario }: { scenario: StaffingScenario }) {
  const {
    total, base, extra, status, difference, minutesPerManager, availableHours,
  } = calculateStaffing(scenario)

  const hours = Math.floor(minutesPerManager / 60)
  const minutes = minutesPerManager % 60

  return (
    <div className={styles.result} aria-live="polite">
      <div className={styles.line}>
        Штат с резервом
        <span className={statusColors[status]}>
          {status} · {difference > 0 ? '+' : '−'}{Math.abs(difference)} ч
        </span>
      </div>

      <div className={styles.total}>
        <b key={total}>{total}</b>
        Основной состав — {base} · Резерв — {extra}
      </div>

      <div className={styles.line}>
        На менеджера
        <strong>{hours} ч {minutes} мин</strong>
      </div>
      <div className={styles.line}>
        Доступно / нужно
        <strong>{availableHours} / {dailyHours} ч</strong>
      </div>

      {difference < 0 && (
        <small>Для покрытия дня нужно хотя бы {minimumShift} в смене.</small>
      )}
    </div>
  )
}

function CalculationDetails({ scenario }: { scenario: StaffingScenario }) {
  const { managers, shiftsPerWeek, reservePercent } = scenario
  const { base, total } = calculateStaffing(scenario)
  const multiplier = (1 + reservePercent / 100).toLocaleString('ru')

  return (
    <details>
      <summary>Как рассчитан штат</summary>
      <div className={styles.math}>
        <div className={styles.line}>
          Минимум в смене
          <strong>{dailyHours} ч ÷ {hoursPerShift} ч → {minimumShift}</strong>
        </div>
        <div className={styles.line}>
          Штат без резерва
          <strong>{managers} × {daysPerWeek} дней ÷ {shiftsPerWeek} смен → {base}</strong>
        </div>
        <div className={styles.line}>
          С резервом
          <strong>{base} × {multiplier} → {total}</strong>
        </div>
        <small>
          Округляем вверх. Резерв на подмены — допущение.
          Для пиков запуска нужен отдельный расчёт.
        </small>
      </div>
    </details>
  )
}

export function TeamCalculator() {
  const [managers, setManagers] = useState(baseline.managers)
  const [shiftsPerWeek, setShifts] = useState(baseline.shiftsPerWeek)
  const [reservePercent, setReserve] = useState(baseline.reservePercent)
  const scenario = { managers, shiftsPerWeek, reservePercent }

  return (
    <section id="team">
      <h2>Калькулятор команды</h2>

      <div className={layout.panel}>
        <div>
          <div className={styles.controls}>
            Менеджеров в смене
            <div className={styles.step}>
              <button
                disabled={managers === minManagers}
                onClick={() => setManagers(n => Math.max(minManagers, n - 1))}
                aria-label="Меньше"
              >
                <Minus />
              </button>
              {managers}
              <button
                disabled={managers === maxManagers}
                onClick={() => setManagers(n => Math.min(maxManagers, n + 1))}
                aria-label="Больше"
              >
                <Plus />
              </button>
            </div>
          </div>

          <input
            aria-label="Менеджеров в смене"
            type="range"
            min={minManagers}
            max={maxManagers}
            value={managers}
            onChange={event => setManagers(event.target.valueAsNumber)}
          />

          <div className={styles.controls}>
            График
            <Choice
              label="График"
              options={schedules}
              value={shiftsPerWeek}
              onChange={setShifts}
              format={days => days + '/' + (daysPerWeek - days)}
            />
          </div>

          <div className={styles.controls}>
            Резерв
            <Choice
              label="Резерв"
              options={reserves}
              value={reservePercent}
              onChange={setReserve}
              format={percent => percent + '%'}
            />
          </div>
        </div>

        <StaffingResult scenario={scenario} />
      </div>

      <CalculationDetails scenario={scenario} />
    </section>
  )
}
