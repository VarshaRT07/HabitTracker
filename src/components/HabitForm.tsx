import { useState } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { addHabit, type HabitFrequency } from '../store/habitSlice'

const frequencies: HabitFrequency[] = ['daily', 'weekly', 'monthly']
const goalOptions = ['5 min', '10 min', '15 min', '20 min', '30 min', '1 hour', '2 hours', '1 session', '2 sessions', '3 sessions']
const timeOptions = ['Anytime', 'Early morning', 'Morning', 'Afternoon', 'Evening', 'Night', 'Before bed']

const todayKey = () => new Date().toISOString().slice(0, 10)

function HabitForm() {
  const dispatch = useDispatch<AppDispatch>()
  const [name, setName] = useState('')
  const [frequency, setFrequency] = useState<HabitFrequency>('daily')
  const [goal, setGoal] = useState('')
  const [time, setTime] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) return

    dispatch(
      addHabit({
        id: `${Date.now()}-${Math.round(Math.random() * 1000)}`,
        name: name.trim(),
        frequency,
        goal: goal.trim() || undefined,
        time: time.trim() || undefined,
        completedDates: [],
        createdAt: todayKey(),
      })
    )

    setName('')
    setGoal('')
    setTime('')
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="habit-name">Habit name</label>
        <input
          id="habit-name"
          type="text"
          placeholder="Meditate, read, drink water..."
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="habit-frequency">Frequency</label>
          <select
            id="habit-frequency"
            value={frequency}
            onChange={(event) => setFrequency(event.target.value as HabitFrequency)}
          >
            {frequencies.map((item) => (
              <option key={item} value={item}>
                {item[0].toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="habit-goal">Goal</label>
          <select
            id="habit-goal"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
          >
            <option value="">Select a goal</option>
            {goalOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="habit-time">Best time</label>
        <select
          id="habit-time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
        >
          <option value="">Select a time</option>
          {timeOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <button className="primary-button full" type="submit">
        Add habit
      </button>
    </form>
  )
}

export default HabitForm
