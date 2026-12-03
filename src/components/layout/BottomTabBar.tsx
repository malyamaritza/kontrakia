import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  FileCheck2,
  CreditCard,
  MoreHorizontal,
} from 'lucide-react';
import { CountBadge } from '@/components/shared/CountBadge';
import { useUnreadSummary } from '@/features/notifications/hooks';
import type { Role } from '@/types/api';
import { cn } from '@/lib/cn';

export interface BottomTabBarProps {
  role: Role;
  onOpenMore: () => void;
}

export function BottomTabBar({ role, onOpenMore }: BottomTabBarProps) {
  const location = useLocation();
  const { data: unreadSummary } = useUnreadSummary();

  const tabs =
    role === 'requester'
      ? [
          { label: 'Beranda', href: '/requester/dashboard', icon: LayoutDashboard, count: 0 },
          {
            label: 'Pekerjaan',
            href: '/requester/jobs',
            icon: Briefcase,
            count: unreadSummary?.by_menu?.jobs ?? 0,
          },
          {
            label: 'Kontrak',
            href: '/requester/contracts',
            icon: FileCheck2,
            count: unreadSummary?.by_menu?.contracts ?? 0,
          },
          {
            label: 'Pembayaran',
            href: '/requester/payments',
            icon: CreditCard,
            count: unreadSummary?.by_menu?.payments ?? 0,
          },
        ]
      : [
          { label: 'Beranda', href: '/vendor/dashboard', icon: LayoutDashboard, count: 0 },
          {
            label: 'Penawaran',
            href: '/vendor/bids',
            icon: Briefcase,
            count: unreadSummary?.by_menu?.bids ?? 0,
          },
          {
            label: 'Kontrak',
            href: '/vendor/contracts',
            icon: FileCheck2,
            count: unreadSummary?.by_menu?.contracts ?? 0,
          },
          {
            label: 'Pembayaran',
            href: '/vendor/payments',
            icon: CreditCard,
            count: unreadSummary?.by_menu?.payments ?? 0,
          },
        ];

  const notifCount = unreadSummary?.total ?? 0;

  return (
    <nav
      aria-label="Navigasi utama mobile"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-line bg-surface lg:hidden print:hidden"
    >
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            location.pathname === tab.href ||
            (tab.href !== `/${role}/dashboard` && location.pathname.startsWith(tab.href));

          return (
            <Link
              key={tab.href}
              to={tab.href}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
                isActive ? 'text-accent-fg font-semibold' : 'text-ink-soft hover:text-ink',
              )}
            >
              <span className="relative">
                <Icon className="h-5 w-5" />
                {tab.count > 0 && (
                  <CountBadge
                    count={tab.count}
                    className="absolute -top-1.5 -right-2.5 scale-90"
                  />
                )}
              </span>
              <span className="truncate max-w-full px-1">{tab.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onOpenMore}
          className="relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-ink-soft hover:text-ink transition-colors"
        >
          <span className="relative">
            <MoreHorizontal className="h-5 w-5" />
            {notifCount > 0 && (
              <CountBadge
                count={notifCount}
                className="absolute -top-1.5 -right-2.5 scale-90"
              />
            )}
          </span>
          <span>Lainnya</span>
        </button>
      </div>
    </nav>
  );
}

