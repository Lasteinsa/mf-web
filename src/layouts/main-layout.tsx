import { Suspense, useState, type ReactNode } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Footer } from '@/components/footer'
import { ParallaxLayer, ParallaxProvider } from '@/components/parallax-layer'
import { RouteErrorBoundary } from '@/components/route-error-boundary'
import { RouteFallback, RouteErrorFallback } from '@/components/route-fallback'
import { TopSpecBar } from '@/components/top-spec-bar'
import { PAGE_ENTER_TRANSITION, PAGE_EXIT_TRANSITION, PARALLAX_DEPTHS } from '@/constants/motion'
import { SITE_META } from '@/data/site'

function resetScrollPosition(): void {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

function StageBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <ParallaxLayer depth={PARALLAX_DEPTHS.grid} className="absolute -inset-6 paper-grid" />
    </div>
  )
}

function RouteStage({
  pathname,
  routeKey,
  retryCount,
  onRetry,
  outlet,
}: {
  pathname: string
  routeKey: string
  retryCount: number
  onRetry: () => void
  outlet: ReactNode
}) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait" initial={false} onExitComplete={resetScrollPosition}>
        <m.div
          key={`${routeKey}:${retryCount}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4, transition: PAGE_EXIT_TRANSITION }}
          transition={PAGE_ENTER_TRANSITION}
        >
          <RouteErrorBoundary
            onRetry={onRetry}
            renderError={(retry) => <RouteErrorFallback path={pathname} onRetry={retry} />}
          >
            {outlet}
          </RouteErrorBoundary>
        </m.div>
      </AnimatePresence>
    </Suspense>
  )
}

export function MainLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const [retryCount, setRetryCount] = useState(0)

  const hideFooter = SITE_META.hiddenFooterPaths.includes(pathname)
  const routeKey = pathname === '/guide' || pathname.startsWith('/guide/') ? '/guide' : pathname
  const handleRetry = () => setRetryCount((count) => count + 1)

  return (
    <ParallaxProvider>
      <div className="relative min-h-screen flex flex-col bg-canvas text-ink selection:bg-ink selection:text-canvas">
        <StageBackdrop />
        <TopSpecBar />

        <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-page-x pt-10 sm:pt-12 pb-8">
          <RouteStage
            pathname={pathname}
            routeKey={routeKey}
            retryCount={retryCount}
            onRetry={handleRetry}
            outlet={outlet}
          />
        </main>

        {!hideFooter && <Footer />}
      </div>
    </ParallaxProvider>
  )
}
