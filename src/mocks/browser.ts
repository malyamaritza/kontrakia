import { setupWorker } from 'msw/browser'
import { generalHandlers } from '@/mocks/handlers/general'
import { authHandlers } from '@/mocks/handlers/auth'
import { jobsHandlers } from '@/mocks/handlers/jobs'

export const worker = setupWorker(...generalHandlers, ...authHandlers, ...jobsHandlers)
