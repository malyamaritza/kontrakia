import { setupWorker } from 'msw/browser'
import { generalHandlers } from '@/mocks/handlers/general'
import { authHandlers } from '@/mocks/handlers/auth'
import { jobsHandlers } from '@/mocks/handlers/jobs'
import { bidsHandlers } from '@/mocks/handlers/bids'
import { contractsHandlers } from '@/mocks/handlers/contracts'
import { paymentsHandlers } from '@/mocks/handlers/payments'
import { dashboardHandlers } from '@/mocks/handlers/dashboard'

export const worker = setupWorker(
  ...generalHandlers,
  ...authHandlers,
  ...jobsHandlers,
  ...bidsHandlers,
  ...contractsHandlers,
  ...paymentsHandlers,
  ...dashboardHandlers
)
