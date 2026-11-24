import { useQuery } from '@tanstack/react-query'
import { jobsService, type GetJobsParams } from '@/services/jobs'
import { qk } from '@/lib/queryClient'
import { POLL_INTERVAL_MS } from '@/config/constants'
import type { Job, Category } from '@/types/api'

export function useCategories() {
  return useQuery<Category[]>({
    queryKey: qk.categories,
    queryFn: () => jobsService.getCategories(),
    staleTime: 5 * 60_000,
  })
}

export function useJobs(params?: GetJobsParams) {
  return useQuery({
    queryKey: qk.jobs(params),
    queryFn: () => jobsService.getJobs(params),
    staleTime: 30_000,
  })
}

export function useJob(id: number) {
  return useQuery<Job>({
    queryKey: qk.job(id),
    queryFn: () => jobsService.getJob(id),
    staleTime: 10_000,
    refetchInterval: (query) => {
      const job = query.state.data
      return job?.status === 'open' ? POLL_INTERVAL_MS : false
    },
  })
}
