import { createContext, useContext, type ReactNode } from 'react'
import { m, useTransform } from 'motion/react'
import { usePointerParallax, type PointerParallax } from '@/hooks/use-pointer-parallax'

const ParallaxContext = createContext<PointerParallax | null>(null)

export interface ParallaxLayerProps {
  depth: number
  className?: string
  children?: ReactNode
}

function ActiveParallaxLayer({
  depth,
  source,
  className,
  children,
}: ParallaxLayerProps & { source: PointerParallax }) {
  const x = useTransform(source.x, [-1, 1], [-depth, depth])
  const y = useTransform(source.y, [-1, 1], [-depth, depth])

  return (
    <m.div style={{ x, y }} className={className}>
      {children}
    </m.div>
  )
}

export function ParallaxProvider({ children }: { children?: ReactNode }) {
  const parallax = usePointerParallax()
  return <ParallaxContext.Provider value={parallax}>{children}</ParallaxContext.Provider>
}

export function ParallaxLayer({ depth, className, children }: ParallaxLayerProps) {
  const source = useContext(ParallaxContext)

  if (!source || depth === 0) {
    return <div className={className}>{children}</div>
  }

  return (
    <ActiveParallaxLayer depth={depth} source={source} className={className}>
      {children}
    </ActiveParallaxLayer>
  )
}
