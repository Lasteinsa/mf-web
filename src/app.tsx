import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import { BrowserRouter } from 'react-router-dom'
import { BootScreen } from '@/components/boot-screen'
import { AppRoutes } from '@/routes'
import { preloadRouteForPath } from '@/routes/registry'

const loadMotionFeatures = () => import('@/lib/motion-features').then((mod) => mod.default)

function useBootReady(): boolean {
  const [booted, setBooted] = useState(false)

  useEffect(() => {
    if (booted) return
    let active = true
    let frameId: number | null = null

    const finish = () => {
      if (!active) return
      frameId = window.requestAnimationFrame(() => {
        if (active) setBooted(true)
      })
    }

    void Promise.allSettled([
      import('@/lib/motion-features'),
      preloadRouteForPath(window.location.pathname),
    ]).then(finish)

    return () => {
      active = false
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [booted])

  return booted
}

export default function App() {
  const booted = useBootReady()

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
        <BrowserRouter>
          {booted && <AppRoutes />}
          <AnimatePresence>
            {!booted && (
              <Fragment key="boot">
                <BootScreen />
              </Fragment>
            )}
          </AnimatePresence>
        </BrowserRouter>
      </LazyMotion>
    </MotionConfig>
  )
}
