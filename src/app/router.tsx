import { createBrowserRouter } from 'react-router-dom'
import { ComingSoon } from '@/pages/shared/ComingSoon'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StyleguidePage } from '@/pages/shared/StyleguidePage'

export const router = createBrowserRouter([
  // Public routes wrapped in PublicLayout
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <ComingSoon title="Beranda" route="/" /> },
      { path: '/jobs', element: <ComingSoon title="Katalog Pekerjaan" route="/jobs" /> },
      { path: '/jobs/:id', element: <ComingSoon title="Detail Pekerjaan" route="/jobs/:id" /> },
      { path: '/login', element: <ComingSoon title="Masuk" route="/login" /> },
      { path: '/register', element: <ComingSoon title="Daftar" route="/register" /> },
      { path: '*', element: <ComingSoon title="Halaman Tidak Ditemukan" route="*" /> },
    ],
  },

  // Requester routes wrapped in DashboardLayout
  {
    path: '/requester',
    element: <DashboardLayout role="requester" />,
    children: [
      { path: 'dashboard', element: <ComingSoon title="Dashboard Pencari Jasa" route="/requester/dashboard" /> },
      { path: 'jobs', element: <ComingSoon title="Pekerjaan Saya" route="/requester/jobs" /> },
      { path: 'jobs/new', element: <ComingSoon title="Buat Pekerjaan Baru" route="/requester/jobs/new" /> },
      { path: 'jobs/:id', element: <ComingSoon title="Detail & Evaluasi Pekerjaan" route="/requester/jobs/:id" /> },
      { path: 'jobs/:id/edit', element: <ComingSoon title="Edit Draft Pekerjaan" route="/requester/jobs/:id/edit" /> },
      { path: 'contracts', element: <ComingSoon title="Kontrak & Berjalan" route="/requester/contracts" /> },
      { path: 'contracts/:id', element: <ComingSoon title="Detail Kontrak" route="/requester/contracts/:id" /> },
      { path: 'payments', element: <ComingSoon title="Pembayaran" route="/requester/payments" /> },
      { path: 'history', element: <ComingSoon title="Riwayat Kerja Sama" route="/requester/history" /> },
      { path: 'profile', element: <ComingSoon title="Profil Pencari Jasa" route="/requester/profile" /> },
      { path: 'notifications', element: <ComingSoon title="Notifikasi Pencari Jasa" route="/requester/notifications" /> },
    ],
  },

  // Vendor routes wrapped in DashboardLayout
  {
    path: '/vendor',
    element: <DashboardLayout role="vendor" />,
    children: [
      { path: 'dashboard', element: <ComingSoon title="Dashboard Vendor" route="/vendor/dashboard" /> },
      { path: 'bids', element: <ComingSoon title="Penawaran Saya" route="/vendor/bids" /> },
      { path: 'contracts', element: <ComingSoon title="Kontrak Saya" route="/vendor/contracts" /> },
      { path: 'contracts/:id', element: <ComingSoon title="Detail Kontrak Vendor" route="/vendor/contracts/:id" /> },
      { path: 'payments', element: <ComingSoon title="Pembayaran Vendor" route="/vendor/payments" /> },
      { path: 'history', element: <ComingSoon title="Riwayat Pekerjaan Vendor" route="/vendor/history" /> },
      { path: 'profile', element: <ComingSoon title="Profil Vendor" route="/vendor/profile" /> },
      { path: 'notifications', element: <ComingSoon title="Notifikasi Vendor" route="/vendor/notifications" /> },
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
