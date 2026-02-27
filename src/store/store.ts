import { combineReducers, configureStore } from '@reduxjs/toolkit'
import habitsReducer from './habitSlice'

const STORAGE_KEY = 'habit-tracker'

const rootReducer = combineReducers({
  habits: habitsReducer,
})

export type RootState = ReturnType<typeof rootReducer>

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw) as Partial<RootState> | null
    if (!parsed || !parsed.habits || !Array.isArray(parsed.habits.habits)) {
      return undefined
    }
    return parsed as RootState
  } catch {
    return undefined
  }
}

const saveState = (state: RootState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore write errors
  }
}

const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState(),
})

export type AppDispatch = typeof store.dispatch

let saveTimeout: number | undefined
store.subscribe(() => {
  window.clearTimeout(saveTimeout)
  saveTimeout = window.setTimeout(() => saveState(store.getState()), 250)
})

export default store
