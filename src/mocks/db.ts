import {
  SEED_CATEGORIES,
  SEED_USERS,
  SEED_JOBS,
  SEED_BIDS,
  SEED_CONTRACTS,
  SEED_PAYMENTS,
} from '@/mocks/seed'
import type { Me, WorkUpdate } from '@/types/api'

export const db = {
  categories: [...SEED_CATEGORIES],
  users: [...SEED_USERS],
  jobs: [...SEED_JOBS],
  bids: [...SEED_BIDS],
  contracts: [...SEED_CONTRACTS],
  payments: [...SEED_PAYMENTS],
  workUpdates: [] as WorkUpdate[],
  currentUser: null as Me | null,
}
