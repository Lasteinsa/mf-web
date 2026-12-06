import { Suspense, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Footer } from '@/components/footer'
import { RouteErrorBoundary } from '@/components/route-error-boundary'
import { RouteFallback, RouteErrorFallback } from '@/components/route-fallback'
import { TopSpecBar } from '@/components/top-spec-bar'
import { PAGE_ENTER_TRANSITION, PAGE_EXIT_TRANSITION, WATERMARK_TRANSITION } from '@/constants/motion'
import { resolveRouteWatermark, SITE_META } from '@/data/site'

function resetScrollPosition(): void {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

function StageBackdrop({ pathname }: { pathname: string }) {
  const watermark = resolveRouteWatermark(pathname)

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className="absolute inset-0 paper-grid" />
      <div className="absolute right-4 bottom-8 sm:right-12 sm:bottom-12 select-none font-heading font-bold leading-none text-[8rem] sm:text-[13rem] text-rule/40">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={watermark}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={WATERMARK_TRANSITION}
            className="inline-block"
          >
            {watermark}
          </m.span>
        </AnimatePresence>
      </div>
    </div>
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
    <div className="relative min-h-screen flex flex-col bg-canvas text-ink selection:bg-ink selection:text-canvas">
      <StageBackdrop pathname={pathname} />
      <TopSpecBar />

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-page-x pt-10 sm:pt-12 pb-8">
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
                onRetry={handleRetry}
                renderError={(retry) => <RouteErrorFallback path={pathname} onRetry={retry} />}
              >
                {outlet}
              </RouteErrorBoundary>
            </m.div>
          </AnimatePresence>
        </Suspense>
      </main>

      {!hideFooter && <Footer />}
    </div>
  )
}
