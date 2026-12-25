import { useRoutes } from 'react-router-dom'
import { MainLayout } from '@/layouts/main-layout'
import { ROUTE_ENTRIES } from './registry'

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <ROUTE_ENTRIES.home.View /> },
        {
          path: 'guide',
          element: <ROUTE_ENTRIES.guideLayout.View />,
          children: [
            { index: true, element: <ROUTE_ENTRIES.guideIndex.View /> },
            { path: ':slug', element: <ROUTE_ENTRIES.guideDetail.View /> },
          ],
        },
        { path: 'privacy', element: <ROUTE_ENTRIES.privacy.View /> },
        { path: 'support', element: <ROUTE_ENTRIES.support.View /> },
        { path: 'closed-testing', element: <ROUTE_ENTRIES.closedTesting.View /> },
        { path: 'donate', element: <ROUTE_ENTRIES.donate.View /> },
        { path: 'supporters', element: <ROUTE_ENTRIES.supporters.View /> },
        { path: 'contributors', element: <ROUTE_ENTRIES.contributors.View /> },
        { path: 'usb-dacs', element: <ROUTE_ENTRIES.usbDacs.View /> },
        { path: 'play', element: <ROUTE_ENTRIES.playUnavailable.View /> },
        { path: '*', element: <ROUTE_ENTRIES.notFound.View /> },
      ],
    },
  ])
}
