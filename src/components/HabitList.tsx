import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { removeHabit, toggleHabitCompletion, type Habit } from '../store/habitSlice'

interface HabitListProps {
  habits: Habit[]
  dateKey: string
}

function HabitList({ habits, dateKey }: HabitListProps) {
  const dispatch = useDispatch<AppDispatch>()

  if (!habits.length) {
    return <p className="panel-note">No habits yet. Add your first one.</p>
  }

  return (
    <div className="habits-list">
      {habits.map((habit) => {
        const completed = habit.completedDates.includes(dateKey)
        return (
          <div className="habit" key={habit.id}>
            <div className="habit-main">
              <p className="habit-title">{habit.name}</p>
              <p className="habit-meta">
                {habit.frequency.toUpperCase()}
                {habit.goal ? ` · ${habit.goal}` : ''}
                {habit.time ? ` · ${habit.time}` : ''}
              </p>
            </div>
            <div className="habit-actions">
              <button
                className={`chip ${completed ? 'active' : ''}`}
                type="button"
                onClick={() => dispatch(toggleHabitCompletion({ id: habit.id, date: dateKey }))}
              >
                {completed ? 'Done' : 'Mark done'}
              </button>
              <button
                className="chip ghost"
                type="button"
                onClick={() => dispatch(removeHabit(habit.id))}
              >
                Remove
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default HabitList
