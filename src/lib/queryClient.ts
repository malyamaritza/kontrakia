import { QueryClient } from '@tanstack/react-query'

export const qk = {
  me: ['me'] as const,
  categories: ['categories'] as const,
  jobs: (p?: object) => ['jobs', p ?? {}] as const,
  job: (id: number) => ['job', id] as const,
  jobBids: (id: number) => ['job', id, 'bids'] as const,
  jobBidders: (id: number) => ['job', id, 'bidders'] as const,
  myBids: (p?: object) => ['my-bids', p ?? {}] as const,
  contracts: (p?: object) => ['contracts', p ?? {}] as const,
  contract: (id: number) => ['contract', id] as const,
  payments: (contractId: number) => ['contract', contractId, 'payments'] as const,
  dashboard: (role: string) => ['dashboard', role] as const,
  notifications: ['notifications'] as const,
  unreadSummary: ['notifications', 'unread-summary'] as const,
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) => {
        const status = (error as { status?: number })?.status
        if (status === 401 || status === 403 || status === 404 || status === 422) {
          return false
        }
        return failureCount < 1
      },
      refetchOnWindowFocus: false,
    },
  },
})
