import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { CountBadge } from '@/components/shared/CountBadge'
import { ModuleTile, type ModuleKey } from '@/components/shared/ModuleTile'
import { Legend } from '@/components/shared/Legend'
import { useMe } from '@/features/auth/hooks'
import { useUnreadSummary } from '@/features/notifications/hooks'
import { getNavGroupsByRole, getPrimaryActionByRole } from '@/config/navigation'
import type { Role } from '@/types/api'
import { cn } from '@/lib/cn'

export interface SidebarProps {
  role: Role
  onNavigate?: () => void
  className?: string
}

function mapHrefToModule(href: string): ModuleKey {
  if (href.includes('/jobs/new') || href.endsWith('/jobs')) return 'jobs'
  if (href === '/jobs') return 'search'
  if (href.includes('/bids')) return 'bids'
  if (href.includes('/contracts')) return 'contracts'
  if (href.includes('/payments')) return 'payments'
  if (href.includes('/history')) return 'history'
  if (href.includes('/profile')) return 'profile'
  if (href.includes('/notifications')) return 'notifications'
  return 'activity'
}

export function Sidebar({ role, onNavigate, className }: SidebarProps) {
  const location = useLocation()
  const navGroups = getNavGroupsByRole(role)
  const primaryAction = getPrimaryActionByRole(role)
  const PrimaryIcon = primaryAction.icon
  const { data: user } = useMe()
  const { data: unreadSummary } = useUnreadSummary()

  const displayName = user?.profile.display_name || user?.name || 'Pengguna'
  const profileTypeLabel =
    user?.profile.entity_type === 'business' ? 'Badan usaha' : 'Perorangan'
  const initials = displayName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  return (
    <aside
      className={cn(
        'w-[248px] h-full bg-surface border-r border-line flex flex-col justify-between p-4 shrink-0 overflow-y-auto',
        className
      )}
    >
      <div>
        {/* Brand & Role Space Title */}
        <div className="px-2 py-2.5 mb-3 border-b border-line">
          <Link to="/" onClick={onNavigate}>
            <Logo className="text-2xl" />
          </Link>
          <p className="mt-1.5 text-xs font-semibold text-accent-fg">
            {role === 'requester' ? 'Ruang Pencari Jasa' : 'Ruang Vendor'}
          </p>
        </div>

        {/* Grouped Navigation */}
        <nav className="space-y-4" aria-label="Menu navigasi">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-2.5 pb-1 text-xs font-semibold text-ink-soft">
                {group.title}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive =
                    location.pathname === item.href ||
                    (item.href !== `/${role}/dashboard` &&
                      item.href !== '/jobs' &&
                      location.pathname.startsWith(item.href))
                  const moduleKey = mapHrefToModule(item.href)

                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={onNavigate}
                      className={cn(
                        'min-h-[44px] flex items-center justify-between gap-2.5 px-2.5 py-1.5 rounded-field text-sm transition-colors',
                        isActive
                          ? 'bg-accent-soft text-accent-fg font-semibold'
                          : 'text-ink-soft font-medium hover:bg-paper hover:text-ink'
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <ModuleTile module={moduleKey} size="sm" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.menuKey && (
                        <CountBadge
                          count={
                            item.menuKey === 'notifications'
                              ? unreadSummary?.total ?? 0
                              : unreadSummary?.by_menu?.[item.menuKey] ?? 0
                          }
                        />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Primary Action */}
        <div className="mt-5 pt-4 border-t border-line space-y-2.5">
          <Link
            to={primaryAction.href}
            onClick={onNavigate}
            className="min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-accent hover:opacity-90 text-white font-semibold text-sm transition-opacity"
          >
            <PrimaryIcon className="w-4 h-4" />
            <span>{primaryAction.label}</span>
          </Link>

          <div className="flex justify-start">
            <Legend />
          </div>
        </div>
      </div>

      {/* Profile Footer */}
      <div className="pt-4 mt-4 border-t border-line space-y-2">
        <Link
          to={role === 'requester' ? '/requester/profile' : '/vendor/profile'}
          onClick={onNavigate}
          className="flex items-center gap-2.5 p-2 rounded-field hover:bg-paper transition-colors"
        >
          <span className="h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold shrink-0">
            {initials || 'U'}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-ink truncate">{displayName}</p>
            <p className="text-[11px] text-ink-soft">{profileTypeLabel}</p>
          </div>
        </Link>

        <p className="px-2 text-xs text-ink-soft">
          Beralih ke{' '}
          <Link to="/" onClick={onNavigate} className="text-accent-fg font-semibold hover:underline">
            Halaman Publik
          </Link>
        </p>
      </div>
    </aside>
  )
}
