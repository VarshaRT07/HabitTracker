import type { HabitFrequency } from '../store/habitSlice'

const options: Array<{ label: string; value: HabitFrequency | 'all' }> = [
  { label: 'All', value: 'all' },
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
]

interface FrequencyTabsProps {
  value: HabitFrequency | 'all'
  onChange: (value: HabitFrequency | 'all') => void
}

function FrequencyTabs({ value, onChange }: FrequencyTabsProps) {
  return (
    <div className="tabs">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`tab ${value === option.value ? 'active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default FrequencyTabs
