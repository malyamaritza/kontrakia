import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { jobsService, type GetJobsParams, type CreateJobPayload } from '@/services/jobs'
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

export function useCreateJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateJobPayload) => jobsService.createJob(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
}

export function useUpdateJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<CreateJobPayload> }) =>
      jobsService.updateJob(id, payload),
    onSuccess: (data) => {
      queryClient.setQueryData(qk.job(data.id), data)
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
}

export function usePublishJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => jobsService.publishJob(id),
    onSuccess: (data) => {
      queryClient.setQueryData(qk.job(data.id), data)
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
}

export function useCancelJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reason }: { id: number; reason: string }) =>
      jobsService.cancelJob(id, reason),
    onSuccess: (data) => {
      queryClient.setQueryData(qk.job(data.id), data)
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
}
