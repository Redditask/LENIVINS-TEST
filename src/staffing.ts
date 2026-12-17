export const dailyHours = 48
export const hoursPerShift = 7
export const daysPerWeek = 7
export const minimumShift = Math.ceil(dailyHours / hoursPerShift)

export const schedules = [5, 6] as const
export const reserves = [10, 20, 30] as const

export type StaffingScenario = {
  managers: number
  shiftsPerWeek: (typeof schedules)[number]
  reservePercent: (typeof reserves)[number]
}

export const baseline: StaffingScenario = {
  managers: minimumShift,
  shiftsPerWeek: 5,
  reservePercent: 20,
}

export function calculateStaffing({
  managers,
  shiftsPerWeek,
  reservePercent,
}: StaffingScenario) {
  const availableHours = managers * hoursPerShift
  const difference = availableHours - dailyHours
  const minutesPerManager = Math.round(dailyHours * 60 / managers)

  // Сначала закрываем все смены недели, затем добавляем целых сотрудников на подмену.
  const base = Math.ceil(managers * daysPerWeek / shiftsPerWeek)
  const extra = Math.ceil(base * reservePercent / 100)
  const status: 'Дефицит' | 'Баланс' | 'Резерв' = difference < 0
    ? 'Дефицит'
    : difference < hoursPerShift ? 'Баланс' : 'Резерв'

  return {
    availableHours,
    difference,
    minutesPerManager,
    base,
    extra,
    total: base + extra,
    status,
  } as const
}
