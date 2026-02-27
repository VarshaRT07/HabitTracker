import './App.css'
import { Provider, useSelector } from 'react-redux'
import { useMemo, useState } from 'react'
import store, { type RootState } from './store/store'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import FrequencyTabs from './components/FrequencyTabs'
import WeekStrip from './components/WeekStrip'
import type { HabitFrequency } from './store/habitSlice'

const todayKey = () => new Date().toISOString().slice(0, 10)

const getLast7Days = () => {
  const days = []
  const now = new Date()
  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date(now)
    date.setDate(now.getDate() - i)
    days.push({
      key: date.toISOString().slice(0, 10),
      label: date.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1),
    })
  }
  return days
}

function HabitDashboard() {
  const habits = useSelector((state: RootState) => state.habits?.habits ?? [])
  const [filter, setFilter] = useState<HabitFrequency | 'all'>('all')
  const dateKey = todayKey()

  const filteredHabits = useMemo(() => {
    if (filter === 'all') return habits
    return habits.filter((habit) => habit.frequency === filter)
  }, [filter, habits])

  const stats = useMemo(() => {
    const completedToday = habits.filter((habit) => habit.completedDates.includes(dateKey)).length
    const weekDays = getLast7Days()
    const weekKeys = new Set(weekDays.map((day) => day.key))
    const completedWeek = new Set<string>()
    habits.forEach((habit) => {
      habit.completedDates.forEach((date) => {
        if (weekKeys.has(date)) completedWeek.add(date)
      })
    })
    const monthKey = dateKey.slice(0, 7)
    const monthlyWins = habits.reduce((total, habit) => {
      return total + habit.completedDates.filter((date) => date.startsWith(monthKey)).length
    }, 0)

    return {
      totalHabits: habits.length,
      completedToday,
      weeklyDays: completedWeek.size,
      monthlyWins,
    }
  }, [habits, dateKey])

  const weekDays = useMemo(() => getLast7Days(), [])
  const weekCompleted = useMemo(() => {
    const set = new Set<string>()
    habits.forEach((habit) => {
      habit.completedDates.forEach((date) => {
        if (weekDays.find((day) => day.key === date)) {
          set.add(date)
        }
      })
    })
    return set
  }, [habits, weekDays])

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="logo">HT</div>
          <div>
            <p className="brand-title">Habit Tracker</p>
            <p className="brand-subtitle">Build consistency, not pressure.</p>
          </div>
        </div>
        <div className="topbar-actions">
          <span className="pill muted">Today: {dateKey}</span>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Daily Focus</p>
            <h1>Small actions, big streaks.</h1>
            <p className="hero-desc">
              Track daily, weekly, and monthly habits. Mark today done, and watch
              the momentum build over time.
            </p>
            <div className="hero-stats">
              <div>
                <p className="stat-value">{stats.completedToday}</p>
                <p className="stat-label">Completed today</p>
              </div>
              <div>
                <p className="stat-value">{stats.totalHabits}</p>
                <p className="stat-label">Habits tracked</p>
              </div>
              <div>
                <p className="stat-value">{stats.monthlyWins}</p>
                <p className="stat-label">Monthly wins</p>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="card-header">
              <p className="card-title">Create a habit</p>
              <span className="pill">Advanced</span>
            </div>
            <HabitForm />
          </div>
        </section>

        <section className="grid">
          <div className="panel">
            <div className="panel-header">
              <p className="panel-title">This Week</p>
              <span className="pill muted">{stats.weeklyDays} active days</span>
            </div>
            <WeekStrip completedDates={weekCompleted} days={weekDays} />
            <p className="panel-note">Keep at least one habit going each day to stay on track.</p>
          </div>

          <div className="panel">
            <div className="panel-header">
              <p className="panel-title">Habits</p>
              <FrequencyTabs value={filter} onChange={setFilter} />
            </div>
            <HabitList habits={filteredHabits} dateKey={dateKey} />
          </div>

          <div className="panel highlight">
            <p className="panel-title">Focus Tip</p>
            <h3>Pair habits with a trigger</h3>
            <p className="panel-note">
              Attach a habit to an existing routine (after coffee, before bed) to
              increase follow-through.
            </p>
            <button className="primary-button full" type="button">
              Add another habit
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <HabitDashboard />
    </Provider>
  )
}

export default App
