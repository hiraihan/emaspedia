import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_THEME,
  THEME_OPTIONS,
  THEME_STORAGE_KEY,
  applyTheme,
  getThemeOption,
  isValidThemeMode,
} from '../data/themes'
import { ThemeContext } from './themeContext'

function readInitialTheme() {
  if (typeof window === 'undefined') return DEFAULT_THEME
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (isValidThemeMode(saved)) {
      return saved
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_THEME
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme)

  const setTheme = useCallback((nextTheme) => {
    setThemeState(isValidThemeMode(nextTheme) ? nextTheme : DEFAULT_THEME)
  }, [])

  useEffect(() => {
    applyTheme(theme)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme)
      } catch {
        // Ignore storage write errors
      }
    }
  }, [theme])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY && isValidThemeMode(event.newValue)) {
        setThemeState(event.newValue)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      themeOption: getThemeOption(theme),
      options: THEME_OPTIONS,
    }),
    [theme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
