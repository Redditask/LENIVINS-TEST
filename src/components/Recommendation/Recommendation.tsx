import { baseline, calculateStaffing } from '../../staffing'
import styles from './Recommendation.module.scss'

const { total } = calculateStaffing(baseline)

export function Recommendation() {
  return (
    <section className={styles.recommendation} id="decision" tabIndex={-1}>
      <h2>Рекомендация</h2>

      <div className={styles.decision}>
        <h3>Своя смена с 18:30 до 22:30</h3>
        <p>
          <strong>64%</strong> контактов вечером · Ответ за 15 минут получают <strong>6%</strong>
        </p>

        <ol>
          <li>
            <strong>Пилот</strong>
            Горячие заявки — своей смене. Остальные — подрядчику.
          </li>
          <li>
            <strong>Сравнение</strong>
            Скорость ответа, оплата за 14 дней, стоимость продажи.
          </li>
          <li>
            <strong>Переход</strong>
            Если пилот успешен — {baseline.managers} в смене, {total} в штате
            при графике 5/2 и резерве {baseline.reservePercent}%.
          </li>
        </ol>
      </div>

      <a href="#root">К обзору ↑</a>
    </section>
  )
}
