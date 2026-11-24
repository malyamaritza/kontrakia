import { setupWorker } from 'msw/browser'
import { generalHandlers } from '@/mocks/handlers/general'

export const worker = setupWorker(...generalHandlers)
