import { Link, useLocation } from 'react-router-dom'
import { APP_NAME } from '@/config/constants'
import { getNavigationByRole } from '@/config/navigation'
import type { Role } from '@/types/api'
import { cn } from '@/lib/cn'

export interface SidebarProps {
  role: Role
  onNavigate?: () => void
  className?: string
}

export function Sidebar({ role, onNavigate, className }: SidebarProps) {
  const location = useLocation()
  const navItems = getNavigationByRole(role)

  return (
    <aside
      className={cn(
        'w-[264px] h-full bg-surface border-r border-line flex flex-col justify-between p-4 shrink-0',
        className
      )}
    >
      <div>
        {/* Brand */}
        <div className="px-3 py-4 mb-3 border-b border-line">
          <Link to="/" className="font-display font-extrabold text-2xl text-brand-600 tracking-tight">
            {APP_NAME}
          </Link>
          <div className="mt-1">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
              {role === 'requester' ? 'Pencari Jasa' : 'Vendor'}
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href

            if (item.isHighlight) {
              return (
                <div key={item.href} className="pt-2 pb-2">
                  <Link
                    to={item.href}
                    onClick={onNavigate}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-field bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition-colors shadow-xs"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onNavigate}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-field text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700 font-semibold'
                    : 'text-ink-soft hover:bg-paper hover:text-ink'
                )}
              >
                <Icon className={cn('w-4 h-4', isActive ? 'text-brand-600' : 'text-ink-soft')} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-line text-xs text-ink-soft">
        <p>Beralih ke <Link to="/" className="text-brand-600 font-semibold hover:underline">Halaman Publik</Link></p>
      </div>
    </aside>
  )
}
