import { createBrowserRouter } from 'react-router-dom'
import { ComingSoon } from '@/pages/shared/ComingSoon'

export const router = createBrowserRouter([
  // Public routes
  { path: '/', element: <ComingSoon title="Beranda" route="/" /> },
  { path: '/jobs', element: <ComingSoon title="Katalog Pekerjaan" route="/jobs" /> },
  { path: '/jobs/:id', element: <ComingSoon title="Detail Pekerjaan" route="/jobs/:id" /> },
  { path: '/login', element: <ComingSoon title="Masuk" route="/login" /> },
  { path: '/register', element: <ComingSoon title="Daftar" route="/register" /> },

  // Requester routes
  { path: '/requester/dashboard', element: <ComingSoon title="Dashboard Pencari Jasa" route="/requester/dashboard" /> },
  { path: '/requester/jobs', element: <ComingSoon title="Pekerjaan Saya" route="/requester/jobs" /> },
  { path: '/requester/jobs/new', element: <ComingSoon title="Buat Pekerjaan Baru" route="/requester/jobs/new" /> },
  { path: '/requester/jobs/:id', element: <ComingSoon title="Detail & Evaluasi Pekerjaan" route="/requester/jobs/:id" /> },
  { path: '/requester/jobs/:id/edit', element: <ComingSoon title="Edit Draft Pekerjaan" route="/requester/jobs/:id/edit" /> },
  { path: '/requester/contracts', element: <ComingSoon title="Kontrak & Berjalan" route="/requester/contracts" /> },
  { path: '/requester/contracts/:id', element: <ComingSoon title="Detail Kontrak" route="/requester/contracts/:id" /> },
  { path: '/requester/payments', element: <ComingSoon title="Pembayaran" route="/requester/payments" /> },
  { path: '/requester/history', element: <ComingSoon title="Riwayat Kerja Sama" route="/requester/history" /> },
  { path: '/requester/profile', element: <ComingSoon title="Profil Pencari Jasa" route="/requester/profile" /> },
  { path: '/requester/notifications', element: <ComingSoon title="Notifikasi Pencari Jasa" route="/requester/notifications" /> },

  // Vendor routes
  { path: '/vendor/dashboard', element: <ComingSoon title="Dashboard Vendor" route="/vendor/dashboard" /> },
  { path: '/vendor/bids', element: <ComingSoon title="Penawaran Saya" route="/vendor/bids" /> },
  { path: '/vendor/contracts', element: <ComingSoon title="Kontrak Saya" route="/vendor/contracts" /> },
  { path: '/vendor/contracts/:id', element: <ComingSoon title="Detail Kontrak Vendor" route="/vendor/contracts/:id" /> },
  { path: '/vendor/payments', element: <ComingSoon title="Pembayaran Vendor" route="/vendor/payments" /> },
  { path: '/vendor/history', element: <ComingSoon title="Riwayat Pekerjaan Vendor" route="/vendor/history" /> },
  { path: '/vendor/profile', element: <ComingSoon title="Profil Vendor" route="/vendor/profile" /> },
  { path: '/vendor/notifications', element: <ComingSoon title="Notifikasi Vendor" route="/vendor/notifications" /> },

  // 404 Catch-all
  { path: '*', element: <ComingSoon title="Halaman Tidak Ditemukan" route="*" /> },
])
