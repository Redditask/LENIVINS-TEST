import styles from './Choice.module.scss'

type ChoiceProps<T extends string | number> = {
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  format?: (option: T) => string
}

export function Choice<T extends string | number>({
  label,
  options,
  value,
  onChange,
  format = String,
}: ChoiceProps<T>) {
  return (
    <div role="group" aria-label={label} className={styles.choice}>
      {options.map(option => (
        <button
          key={option}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {format(option)}
        </button>
      ))}
    </div>
  )
}
