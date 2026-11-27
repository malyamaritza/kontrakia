import { useState, useEffect } from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { CountBadge } from '@/components/shared/CountBadge'
import { APP_NAME } from '@/config/constants'
import { useMe, useLogout } from '@/features/auth/hooks'
import { useUnreadSummary } from '@/features/notifications/hooks'
import type { Role } from '@/types/api'
import { Menu, X, User as UserIcon, LogOut, Bell, ClipboardList, Store } from 'lucide-react'
import { toast } from 'sonner'

export interface DashboardLayoutProps {
  role: Role
}

export function DashboardLayout({ role }: DashboardLayoutProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const { data: user } = useMe()
  const { data: unreadSummary } = useUnreadSummary()
  const logoutMutation = useLogout()
  const navigate = useNavigate()

  const unreadCount = unreadSummary?.total ?? 0

  useEffect(() => {
    document.title = unreadCount > 0 ? `(${unreadCount}) ${APP_NAME}` : `${APP_NAME} — Lelang Pekerjaan & Jasa Sederhana`
    return () => {
      document.title = `${APP_NAME} — Lelang Pekerjaan & Jasa Sederhana`
    }
  }, [unreadCount])

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync()
      toast.success('Berhasil keluar.')
      navigate('/', { replace: true })
    } catch {
      toast.error('Gagal keluar.')
    }
  }

  const profileRoute = role === 'requester' ? '/requester/profile' : '/vendor/profile'
  const notificationsRoute = role === 'requester' ? '/requester/notifications' : '/vendor/notifications'

  return (
    <div data-role={role} className="min-h-screen flex bg-paper text-ink">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-screen sticky top-0 print:hidden">
        <Sidebar role={role} />
      </div>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex print:hidden">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 w-[264px] h-full bg-surface shadow-float">
            <div className="absolute top-3 right-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="p-1.5 rounded-full text-ink-soft hover:bg-neutral-bg"
                aria-label="Tutup menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <Sidebar role={role} onNavigate={() => setMobileDrawerOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b border-line bg-surface px-5 md:px-8 flex items-center justify-between sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="relative lg:hidden p-2 rounded-field text-ink-soft hover:text-ink hover:bg-paper transition-colors"
              aria-label="Buka menu"
            >
              <Menu className="w-6 h-6" />
              <CountBadge count={unreadCount} className="absolute top-0.5 right-0.5" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-soft text-accent-fg">
              {role === 'requester' ? (
                <>
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>Pencari Jasa</span>
                </>
              ) : (
                <>
                  <Store className="w-3.5 h-3.5" />
                  <span>Vendor</span>
                </>
              )}
            </span>
          </div>

          {/* User actions: Notifications + profile preview */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to={notificationsRoute}
              className="relative p-2 rounded-field text-ink-soft hover:text-ink hover:bg-paper transition-colors"
              title="Notifikasi"
              aria-label="Lihat Notifikasi"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-2xs font-bold font-mono text-white bg-danger-fg rounded-full">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>

            <Link
              to={profileRoute}
              className="flex items-center gap-2 px-3 py-1.5 rounded-field hover:bg-paper text-sm text-ink transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
                <UserIcon className="w-4 h-4" />
              </div>
              <span className="font-medium hidden sm:inline">
                {user?.profile.display_name || user?.name || 'Profil Pengguna'}
              </span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-field text-ink-soft hover:text-danger-fg hover:bg-danger-bg/20 transition-colors"
              title="Keluar"
              aria-label="Keluar"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-5 md:p-8 max-w-[1200px] w-full mx-auto print:p-0 print:max-w-none">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
