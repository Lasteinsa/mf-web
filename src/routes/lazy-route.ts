import { createElement, lazy, type ComponentType, type ReactElement } from 'react'

type RouteModule = { default: ComponentType<Record<string, never>> }

export interface LazyRouteEntry {
  View: () => ReactElement
  preload: () => Promise<RouteModule>
  resetIfFailed: () => void
}

export function createLazyRoute(importer: () => Promise<RouteModule>): LazyRouteEntry {
  let failed = false
  let pending: Promise<RouteModule> | null = null
  let component = lazy(load)

  function load(): Promise<RouteModule> {
    if (pending) return pending
    failed = false
    pending = importer().catch((error: unknown) => {
      failed = true
      pending = null
      throw error
    })
    return pending
  }

  function View(): ReactElement {
    return createElement(component)
  }

  return {
    View,
    preload: load,
    resetIfFailed() {
      if (!failed) return
      failed = false
      pending = null
      component = lazy(load)
    },
  }
}
