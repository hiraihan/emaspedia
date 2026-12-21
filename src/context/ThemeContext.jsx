import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_THEME,
  THEME_DEFAULT_STORAGE_KEY,
  THEME_LOCKED_STORAGE_KEY,
  THEME_OPTIONS,
  THEME_STORAGE_KEY,
  applyTheme,
  getThemeOption,
  isValidThemeMode,
} from '../data/themes'
export const ThemeContext = createContext(null)

function readSavedVisitorTheme() {
  if (typeof window === 'undefined') return null
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (isValidThemeMode(saved)) {
      return saved
    }
  } catch {
    // Ignore storage read errors
  }
  return null
}

function readCachedAdminDefault() {
  if (typeof window === 'undefined') return DEFAULT_THEME
  try {
    const cached = window.localStorage.getItem(THEME_DEFAULT_STORAGE_KEY)
    if (isValidThemeMode(cached)) {
      return cached
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_THEME
}

function readCachedThemeLocked() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(THEME_LOCKED_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function ThemeProvider({ children }) {
  const [visitorTheme, setVisitorTheme] = useState(readSavedVisitorTheme)
  const [previewVisitorTheme, setPreviewVisitorTheme] = useState(null)
  const [adminPolicy, setAdminPolicy] = useState(() => ({
    defaultTheme: readCachedAdminDefault(),
    allowVisitorThemeSwitch: !readCachedThemeLocked(),
    isPreview: false,
  }))

  const syncAdminThemePolicy = useCallback(
    ({ defaultTheme, allowVisitorThemeSwitch, isPreview = false }) => {
      const safeDefault = isValidThemeMode(defaultTheme) ? defaultTheme : DEFAULT_THEME
      const allowSwitch = allowVisitorThemeSwitch !== false
      const previewFlag = Boolean(isPreview)

      setAdminPolicy((prev) => {
        if (
          prev.defaultTheme === safeDefault &&
          prev.allowVisitorThemeSwitch === allowSwitch &&
          prev.isPreview === previewFlag
        ) {
          return prev
        }
        return {
          defaultTheme: safeDefault,
          allowVisitorThemeSwitch: allowSwitch,
          isPreview: previewFlag,
        }
      })

      if (previewFlag) {
        setPreviewVisitorTheme(null)
      } else if (typeof window !== 'undefined') {
        try {
          if (safeDefault === DEFAULT_THEME) {
            window.localStorage.removeItem(THEME_DEFAULT_STORAGE_KEY)
          } else {
            window.localStorage.setItem(THEME_DEFAULT_STORAGE_KEY, safeDefault)
          }
          if (allowSwitch) {
            window.localStorage.removeItem(THEME_LOCKED_STORAGE_KEY)
          } else {
            window.localStorage.setItem(THEME_LOCKED_STORAGE_KEY, '1')
          }
        } catch {
          // Ignore storage write errors
        }
      }
    },
    [],
  )

  const theme = useMemo(() => {
    if (adminPolicy.isPreview) {
      if (adminPolicy.allowVisitorThemeSwitch && previewVisitorTheme) {
        return previewVisitorTheme
      }
      return adminPolicy.defaultTheme
    }
    if (adminPolicy.allowVisitorThemeSwitch && visitorTheme) {
      return visitorTheme
    }
    return adminPolicy.defaultTheme
  }, [adminPolicy, previewVisitorTheme, visitorTheme])

  const setTheme = useCallback(
    (nextTheme) => {
      if (!adminPolicy.allowVisitorThemeSwitch) {
        return
      }
      const safeTheme = isValidThemeMode(nextTheme) ? nextTheme : DEFAULT_THEME
      if (adminPolicy.isPreview) {
        setPreviewVisitorTheme(safeTheme)
        return
      }
      setVisitorTheme(safeTheme)
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, safeTheme)
        } catch {
          // Ignore storage write errors
        }
      }
    },
    [adminPolicy.allowVisitorThemeSwitch, adminPolicy.isPreview],
  )

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        if (isValidThemeMode(event.newValue)) {
          setVisitorTheme(event.newValue)
        } else if (event.newValue === null) {
          setVisitorTheme(null)
        }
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
      defaultTheme: adminPolicy.defaultTheme,
      allowVisitorThemeSwitch: adminPolicy.allowVisitorThemeSwitch,
      syncAdminThemePolicy,
    }),
    [theme, setTheme, adminPolicy.defaultTheme, adminPolicy.allowVisitorThemeSwitch, syncAdminThemePolicy],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
