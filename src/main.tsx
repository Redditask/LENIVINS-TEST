import { createRoot } from 'react-dom/client'
import './styles/global.scss'

import { Overview } from './components/Overview/Overview'
import { Contractor } from './components/Contractor/Contractor'
import { SalesFunnel } from './components/SalesFunnel/SalesFunnel'
import { TeamCalculator } from './components/TeamCalculator/TeamCalculator'
import { Recommendation } from './components/Recommendation/Recommendation'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Не найден контейнер отчёта')
}

createRoot(root).render(
  <>
    <Overview />
    <Contractor />
    <SalesFunnel />
    <TeamCalculator />
    <Recommendation />
  </>,
)
