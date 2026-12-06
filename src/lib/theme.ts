import { flushSync } from 'react-dom'
import { THEME_TRANSITION_MS } from '@/constants/motion'

export type ThemeId = 'paper' | 'tactical'

export interface ThemeOption {
  id: ThemeId
  label: string
}

export const THEMES: ThemeOption[] = [
  { id: 'paper', label: 'Paper' },
  { id: 'tactical', label: 'Tactical' },
]

const STORAGE_KEY = 'mf-web:theme'
const listeners = new Set<() => void>()
let fallbackTimer: number | null = null

function isThemeId(value: string | null | undefined): value is ThemeId {
  return value === 'paper' || value === 'tactical'
}

function readInitialTheme(): ThemeId {
  if (typeof document !== 'undefined' && isThemeId(document.documentElement.dataset.theme)) {
    return document.documentElement.dataset.theme
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isThemeId(stored) ? stored : 'paper'
  } catch {
    return 'paper'
  }
}

function persistTheme(next: ThemeId): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
    return true
  } catch {
    return false
  }
}

let currentTheme: ThemeId = readInitialTheme()

function notifyListeners(): void {
  for (const listener of listeners) {
    listener()
  }
}

function applyThemeDom(next: ThemeId): void {
  currentTheme = next
  document.documentElement.dataset.theme = next
  persistTheme(next)
}

function applyWithCssFallback(next: ThemeId): void {
  const root = document.documentElement
  root.dataset.themeTransitioning = 'true'
  applyThemeDom(next)
  notifyListeners()

  if (fallbackTimer !== null) {
    window.clearTimeout(fallbackTimer)
  }
  fallbackTimer = window.setTimeout(() => {
    delete root.dataset.themeTransitioning
    fallbackTimer = null
  }, THEME_TRANSITION_MS)
}

function handleTransitionError(error: unknown): void {
  if (!(error instanceof DOMException && error.name === 'AbortError')) {
    console.warn('[theme] view transition failed', error)
  }
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getTheme(): ThemeId {
  return currentTheme
}

export function setTheme(next: ThemeId): void {
  if (next === currentTheme) {
    return
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion || document.hidden) {
    applyThemeDom(next)
    notifyListeners()
    return
  }

  if (typeof document.startViewTransition === 'function') {
    try {
      const transition = document.startViewTransition(() => {
        applyThemeDom(next)
        flushSync(notifyListeners)
      })
      void transition.ready.catch(handleTransitionError)
      void transition.finished.catch(handleTransitionError)
      return
    } catch {
      applyWithCssFallback(next)
      return
    }
  }

  applyWithCssFallback(next)
}

export function toggleTheme(): void {
  setTheme(currentTheme === 'paper' ? 'tactical' : 'paper')
}
