import { lazy } from 'react'
import { useRoutes } from 'react-router-dom'
import { MainLayout } from '@/layouts/main-layout'

const Home = lazy(() => import('@/pages/home'))
const GuideLayout = lazy(() => import('@/pages/guide-layout'))
const GuideIndex = lazy(() => import('@/pages/guide-index'))
const GuideDetail = lazy(() => import('@/pages/guide-detail'))
const Privacy = lazy(() => import('@/pages/privacy'))
const Support = lazy(() => import('@/pages/support'))
const ClosedTesting = lazy(() => import('@/pages/closed-testing'))
const Donate = lazy(() => import('@/pages/donate'))
const Supporters = lazy(() => import('@/pages/supporters'))
const Contributors = lazy(() => import('@/pages/contributors'))
const UsbDacs = lazy(() => import('@/pages/usb-dacs'))
const NotFound = lazy(() => import('@/pages/not-found'))

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: 'guide',
          element: <GuideLayout />,
          children: [
            { index: true, element: <GuideIndex /> },
            { path: ':slug', element: <GuideDetail /> },
          ],
        },
        { path: 'privacy', element: <Privacy /> },
        { path: 'support', element: <Support /> },
        { path: 'closed-testing', element: <ClosedTesting /> },
        { path: 'donate', element: <Donate /> },
        { path: 'supporters', element: <Supporters /> },
        { path: 'contributors', element: <Contributors /> },
        { path: 'usb-dacs', element: <UsbDacs /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ])
}
