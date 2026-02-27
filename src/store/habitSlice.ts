import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type HabitFrequency = 'daily' | 'weekly' | 'monthly'

export interface Habit {
  id: string
  name: string
  frequency: HabitFrequency
  goal?: string
  time?: string
  completedDates: string[]
  createdAt: string
}

interface HabitState {
  habits: Habit[]
}

const initialState: HabitState = {
  habits: [],
}

export const habitSlice = createSlice({
  name: 'habit',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<Habit>) => {
      state.habits.push(action.payload)
    },
    removeHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter((habit) => habit.id !== action.payload)
    },
    toggleHabitCompletion: (
      state,
      action: PayloadAction<{ id: string; date: string }>
    ) => {
      const { id, date } = action.payload
      const habit = state.habits.find((item) => item.id === id)
      if (habit) {
        if (habit.completedDates.includes(date)) {
          habit.completedDates = habit.completedDates.filter((d) => d !== date)
        } else {
          habit.completedDates.push(date)
        }
      }
    },
  },
})

export const { addHabit, removeHabit, toggleHabitCompletion } = habitSlice.actions

export default habitSlice.reducer


