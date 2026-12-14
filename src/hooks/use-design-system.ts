import { useSyncExternalStore } from 'react'
import {
  getDesignSystem,
  setDesignSystem,
  subscribeDesignSystem,
  type DesignSystemId,
} from '@/lib/design-system'

const getServerDesignSystem = (): DesignSystemId => 'apple'

export function useDesignSystem(): {
  design: DesignSystemId
  setDesign: (next: DesignSystemId) => void
} {
  const design = useSyncExternalStore(subscribeDesignSystem, getDesignSystem, getServerDesignSystem)
  return { design, setDesign: setDesignSystem }
}
