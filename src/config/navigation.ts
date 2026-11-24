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
} from 'lucide-react'
import type { Role } from '@/types/api'

export interface NavItem {
  label: string
  href: string
  icon: typeof LayoutDashboard
  isHighlight?: boolean
  isOptional?: boolean
}

export const REQUESTER_NAVIGATION: NavItem[] = [
  { label: 'Dashboard', href: '/requester/dashboard', icon: LayoutDashboard },
  { label: 'Pekerjaan saya', href: '/requester/jobs', icon: Briefcase },
  { label: 'Buat pekerjaan', href: '/requester/jobs/new', icon: PlusCircle, isHighlight: true },
  { label: 'Kontrak & berjalan', href: '/requester/contracts', icon: FileCheck2 },
  { label: 'Pembayaran', href: '/requester/payments', icon: CreditCard },
  { label: 'Riwayat', href: '/requester/history', icon: History },
  { label: 'Profil', href: '/requester/profile', icon: User },
  { label: 'Notifikasi', href: '/requester/notifications', icon: Bell, isOptional: true },
]

export const VENDOR_NAVIGATION: NavItem[] = [
  { label: 'Dashboard', href: '/vendor/dashboard', icon: LayoutDashboard },
  { label: 'Jelajah pekerjaan', href: '/jobs', icon: Search },
  { label: 'Penawaran saya', href: '/vendor/bids', icon: Briefcase },
  { label: 'Kontrak saya', href: '/vendor/contracts', icon: FileCheck2 },
  { label: 'Pembayaran', href: '/vendor/payments', icon: CreditCard },
  { label: 'Riwayat', href: '/vendor/history', icon: History },
  { label: 'Profil', href: '/vendor/profile', icon: User },
  { label: 'Notifikasi', href: '/vendor/notifications', icon: Bell, isOptional: true },
]

export function getNavigationByRole(role: Role): NavItem[] {
  return role === 'requester' ? REQUESTER_NAVIGATION : VENDOR_NAVIGATION
}
