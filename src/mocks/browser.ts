import { setupWorker } from 'msw/browser'
import { generalHandlers } from '@/mocks/handlers/general'
import { authHandlers } from '@/mocks/handlers/auth'

export const worker = setupWorker(...generalHandlers, ...authHandlers)
