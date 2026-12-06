import { useSyncExternalStore } from 'react'
import { getTheme, setTheme, subscribeTheme, toggleTheme } from '@/lib/theme'

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme)
  return { theme, setTheme, toggleTheme }
}
