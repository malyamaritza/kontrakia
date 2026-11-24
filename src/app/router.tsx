import { createBrowserRouter } from 'react-router-dom'
import { ComingSoon } from '@/pages/shared/ComingSoon'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StyleguidePage } from '@/pages/shared/StyleguidePage'
import { LoginPage } from '@/pages/public/LoginPage'
import { RegisterPage } from '@/pages/public/RegisterPage'
import { HomePage } from '@/pages/public/HomePage'
import { JobsPage } from '@/pages/public/JobsPage'
import { JobDetailPage } from '@/pages/public/JobDetailPage'
import { NotFoundPage } from '@/pages/public/NotFoundPage'
import { ProfilePage } from '@/pages/shared/ProfilePage'
import { RequesterDashboardPage } from '@/pages/requester/RequesterDashboardPage'
import { RequesterJobsListPage } from '@/pages/requester/RequesterJobsListPage'
import { RequesterJobCreatePage } from '@/pages/requester/RequesterJobCreatePage'
import { RequesterJobEditPage } from '@/pages/requester/RequesterJobEditPage'
import { RequesterJobDetailPage } from '@/pages/requester/RequesterJobDetailPage'
import { RequesterContractsPage } from '@/pages/requester/RequesterContractsPage'
import { RequesterPaymentsPage } from '@/pages/requester/RequesterPaymentsPage'
import { VendorContractsPage } from '@/pages/vendor/VendorContractsPage'
import { VendorPaymentsPage } from '@/pages/vendor/VendorPaymentsPage'
import { ContractDetailPage } from '@/pages/shared/ContractDetailPage'
import { VendorDashboardPage } from '@/pages/vendor/VendorDashboardPage'
import { VendorBidsPage } from '@/pages/vendor/VendorBidsPage'
import { RequireAuth, RequireRole, GuestOnly } from '@/app/guards'

export const router = createBrowserRouter([
  // Public routes wrapped in PublicLayout
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/jobs', element: <JobsPage /> },
      { path: '/jobs/:id', element: <JobDetailPage /> },

      // Guest only routes
      {
        element: <GuestOnly />,
        children: [
          { path: '/login', element: <LoginPage /> },
          { path: '/register', element: <RegisterPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },

  // Authenticated routes wrapped in RequireAuth
  {
    element: <RequireAuth />,
    children: [
      // Requester routes
      {
        path: '/requester',
        element: <RequireRole role="requester" />,
        children: [
          {
            element: <DashboardLayout role="requester" />,
            children: [
              { path: 'dashboard', element: <RequesterDashboardPage /> },
              { path: 'jobs', element: <RequesterJobsListPage /> },
              { path: 'jobs/new', element: <RequesterJobCreatePage /> },
              { path: 'jobs/:id', element: <RequesterJobDetailPage /> },
              { path: 'jobs/:id/edit', element: <RequesterJobEditPage /> },
              { path: 'contracts', element: <RequesterContractsPage /> },
              { path: 'contracts/:id', element: <ContractDetailPage /> },
              { path: 'payments', element: <RequesterPaymentsPage /> },
              { path: 'history', element: <ComingSoon title="Riwayat Kerja Sama" route="/requester/history" /> },
              { path: 'profile', element: <ProfilePage /> },
              { path: 'notifications', element: <ComingSoon title="Notifikasi Pencari Jasa" route="/requester/notifications" /> },
            ],
          },
        ],
      },

      // Vendor routes
      {
        path: '/vendor',
        element: <RequireRole role="vendor" />,
        children: [
          {
            element: <DashboardLayout role="vendor" />,
            children: [
              { path: 'dashboard', element: <VendorDashboardPage /> },
              { path: 'bids', element: <VendorBidsPage /> },
              { path: 'contracts', element: <VendorContractsPage /> },
              { path: 'contracts/:id', element: <ContractDetailPage /> },
              { path: 'payments', element: <VendorPaymentsPage /> },
              { path: 'history', element: <ComingSoon title="Riwayat Pekerjaan Vendor" route="/vendor/history" /> },
              { path: 'profile', element: <ProfilePage /> },
              { path: 'notifications', element: <ComingSoon title="Notifikasi Vendor" route="/vendor/notifications" /> },
            ],
          },
        ],
      },
    ],
  },

  // Dev Styleguide route (hanya aktif saat dev)
  ...(import.meta.env.DEV
    ? [
        {
          path: '/__styleguide',
          element: <StyleguidePage />,
        },
      ]
    : []),
])
