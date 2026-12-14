import { flushSync } from 'react-dom'

export type DesignSystemId = 'apple' | 'material' | 'fluent'

export interface DesignSystemOption {
  id: DesignSystemId
  label: string
  shortLabel: string
}

export const DESIGN_SYSTEMS: readonly DesignSystemOption[] = [
  { id: 'apple', label: 'Apple HIG', shortLabel: 'Apple' },
  { id: 'material', label: 'Material 3', shortLabel: 'Material' },
  { id: 'fluent', label: 'Fluent 2', shortLabel: 'Fluent' },
]

const STORAGE_KEY = 'mf-web:design'
const listeners = new Set<() => void>()

function isDesignSystemId(value: string | null): value is DesignSystemId {
  return value === 'apple' || value === 'material' || value === 'fluent'
}

function readInitialDesignSystem(): DesignSystemId {
  if (typeof document === 'undefined') return 'apple'
  const fromDom = document.documentElement.dataset.design ?? null
  if (isDesignSystemId(fromDom)) return fromDom
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isDesignSystemId(stored) ? stored : 'apple'
  } catch {
    return 'apple'
  }
}

let currentDesign: DesignSystemId = readInitialDesignSystem()

function commitDesignSystem(next: DesignSystemId): void {
  currentDesign = next
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.design = next
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Ignore restricted storage contexts
  }
  for (const listener of listeners) {
    listener()
  }
}

export function getDesignSystem(): DesignSystemId {
  return currentDesign
}

export function subscribeDesignSystem(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function setDesignSystem(next: DesignSystemId): void {
  if (next === currentDesign) return

  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (typeof document !== 'undefined' && 'startViewTransition' in document && !reduceMotion) {
    document.startViewTransition(() => {
      flushSync(() => commitDesignSystem(next))
    })
    return
  }

  commitDesignSystem(next)
}
