import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { CountBadge } from '@/components/shared/CountBadge'
import { useUnreadSummary } from '@/features/notifications/hooks'
import { getNavGroupsByRole, getPrimaryActionByRole } from '@/config/navigation'
import type { Role } from '@/types/api'
import { cn } from '@/lib/cn'

export interface SidebarProps {
  role: Role
  onNavigate?: () => void
  className?: string
}

export function Sidebar({ role, onNavigate, className }: SidebarProps) {
  const location = useLocation()
  const navGroups = getNavGroupsByRole(role)
  const primaryAction = getPrimaryActionByRole(role)
  const PrimaryIcon = primaryAction.icon
  const { data: unreadSummary } = useUnreadSummary()

  return (
    <aside
      className={cn(
        'w-[264px] h-full bg-surface border-r border-line flex flex-col justify-between p-4 shrink-0 overflow-y-auto',
        className
      )}
    >
      <div>
        {/* Brand & Role Space Title */}
        <div className="px-3 py-3 mb-3 border-b border-line">
          <Link to="/">
            <Logo className="text-2xl" />
          </Link>
          <div className="mt-2">
            <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-fg">
              {role === 'requester' ? 'Ruang Pencari Jasa' : 'Ruang Vendor'}
            </span>
          </div>
        </div>

        {/* Primary Action */}
        <div className="mb-4">
          <Link
            to={primaryAction.href}
            onClick={onNavigate}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-field bg-accent hover:opacity-90 text-white font-semibold text-sm transition-opacity shadow-xs"
          >
            <PrimaryIcon className="w-4 h-4" />
            <span>{primaryAction.label}</span>
          </Link>
        </div>

        {/* Grouped Navigation */}
        <nav className="space-y-4" aria-label="Menu navigasi">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-3 pb-1 text-xs font-semibold text-ink-soft">
                {group.title}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.href

                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={onNavigate}
                      className={cn(
                        'flex items-center justify-between gap-3 px-3 py-2 rounded-field text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-accent-soft text-accent-fg font-semibold'
                          : 'text-ink-soft hover:bg-paper hover:text-ink'
                      )}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className={cn('w-4 h-4 shrink-0', isActive ? 'text-accent-fg' : 'text-ink-soft')} />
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
      </div>

      <div className="p-3 mt-4 border-t border-line text-xs text-ink-soft">
        <p>
          Beralih ke{' '}
          <Link to="/" className="text-accent-fg font-semibold hover:underline">
            Halaman Publik
          </Link>
        </p>
      </div>
    </aside>
  )
}
