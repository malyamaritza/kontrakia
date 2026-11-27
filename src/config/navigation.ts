import {
  LayoutDashboard,
  Briefcase,
  FileCheck2,
  CreditCard,
  History,
  User,
  Bell,
  Search,
  PlusCircle,
  Gavel,
} from 'lucide-react'
import type { Role } from '@/types/api'

export type NavMenuKey = 'jobs' | 'bids' | 'contracts' | 'payments' | 'notifications'

export interface NavItem {
  label: string
  href: string
  icon: typeof LayoutDashboard
  menuKey?: NavMenuKey
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export const REQUESTER_NAV_GROUPS: NavGroup[] = [
  {
    title: 'Lelang',
    items: [
      { label: 'Dashboard', href: '/requester/dashboard', icon: LayoutDashboard },
      { label: 'Pekerjaan saya', href: '/requester/jobs', icon: Briefcase, menuKey: 'jobs' },
    ],
  },
  {
    title: 'Kerja sama',
    items: [
      { label: 'Kontrak & berjalan', href: '/requester/contracts', icon: FileCheck2, menuKey: 'contracts' },
    ],
  },
  {
    title: 'Keuangan',
    items: [
      { label: 'Pembayaran', href: '/requester/payments', icon: CreditCard, menuKey: 'payments' },
    ],
  },
  {
    title: 'Lainnya',
    items: [
      { label: 'Riwayat', href: '/requester/history', icon: History },
      { label: 'Profil', href: '/requester/profile', icon: User },
      { label: 'Notifikasi', href: '/requester/notifications', icon: Bell, menuKey: 'notifications' },
    ],
  },
]

export const VENDOR_NAV_GROUPS: NavGroup[] = [
  {
    title: 'Cari & tawar',
    items: [
      { label: 'Dashboard', href: '/vendor/dashboard', icon: LayoutDashboard },
      { label: 'Jelajah pekerjaan', href: '/jobs', icon: Search },
      { label: 'Penawaran saya', href: '/vendor/bids', icon: Gavel, menuKey: 'bids' },
    ],
  },
  {
    title: 'Kerja sama',
    items: [
      { label: 'Kontrak saya', href: '/vendor/contracts', icon: FileCheck2, menuKey: 'contracts' },
    ],
  },
  {
    title: 'Keuangan',
    items: [
      { label: 'Pembayaran', href: '/vendor/payments', icon: CreditCard, menuKey: 'payments' },
    ],
  },
  {
    title: 'Lainnya',
    items: [
      { label: 'Riwayat', href: '/vendor/history', icon: History },
      { label: 'Profil', href: '/vendor/profile', icon: User },
      { label: 'Notifikasi', href: '/vendor/notifications', icon: Bell, menuKey: 'notifications' },
    ],
  },
]

export function getNavGroupsByRole(role: Role): NavGroup[] {
  return role === 'requester' ? REQUESTER_NAV_GROUPS : VENDOR_NAV_GROUPS
}

export function getPrimaryActionByRole(role: Role) {
  return role === 'requester'
    ? { label: 'Buat pekerjaan', href: '/requester/jobs/new', icon: PlusCircle }
    : { label: 'Cari pekerjaan', href: '/jobs', icon: Search }
}
