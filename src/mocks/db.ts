import {
  SEED_CATEGORIES,
  SEED_USERS,
  SEED_JOBS,
  SEED_BIDS,
  SEED_CONTRACTS,
  SEED_PAYMENTS,
} from '@/mocks/seed'
import type { Me, WorkUpdate, AppNotification } from '@/types/api'

const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 1,
    user_id: 1, // Requester Rina
    title: 'Penawaran Baru Masuk',
    body: 'Vendor CV Berkah Katering mengajukan penawaran Rp1.250.000 pada pekerjaan Anda.',
    action_url: '/requester/jobs/101',
    read_at: null,
    created_at: new Date(Date.now() - 3600 * 1000).toISOString(),
  },
  {
    id: 2,
    user_id: 1, // Requester Rina
    title: 'Kontrak Baru Dibuat',
    body: 'Kontrak #301 telah dibuat. Menunggu persetujuan dari Vendor pelaksana.',
    action_url: '/requester/contracts/301',
    read_at: null,
    created_at: new Date(Date.now() - 1800 * 1000).toISOString(),
  },
  {
    id: 3,
    user_id: 4, // Vendor Berkah
    title: 'Anda Memenangkan Lelang!',
    body: 'Selamat! Penawaran Anda pada "Penyediaan 50 nasi kotak" telah dipilih oleh Pencari Jasa.',
    action_url: '/vendor/contracts/301',
    read_at: null,
    created_at: new Date(Date.now() - 1800 * 1000).toISOString(),
  },
]

export const db = {
  categories: [...SEED_CATEGORIES],
  users: [...SEED_USERS],
  jobs: [...SEED_JOBS],
  bids: [...SEED_BIDS],
  contracts: [...SEED_CONTRACTS],
  payments: [...SEED_PAYMENTS],
  workUpdates: [] as WorkUpdate[],
  notifications: [...SEED_NOTIFICATIONS],
  currentUser: null as Me | null,
}
