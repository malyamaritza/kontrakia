import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { contractsService, type GetContractsParams } from '@/services/contracts'
import { qk } from '@/lib/queryClient'
import type { AwardBody } from '@/types/api'

export function useContracts(params?: GetContractsParams) {
  return useQuery({
    queryKey: qk.contracts(params),
    queryFn: () => contractsService.getContracts(params),
    staleTime: 15_000,
  })
}

export function useContract(id: number) {
  return useQuery({
    queryKey: qk.contract(id),
    queryFn: () => contractsService.getContract(id),
    enabled: !!id,
    staleTime: 10_000,
  })
}

export function useApproveContract() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => contractsService.approveContract(id),
    onSuccess: (contract) => {
      queryClient.invalidateQueries({ queryKey: qk.contract(contract.id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
      queryClient.invalidateQueries({ queryKey: qk.job(contract.job_id) })
    },
  })
}

export function useAwardJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ jobId, body }: { jobId: number; body: AwardBody }) =>
      contractsService.awardJob(jobId, body),
    onSuccess: (contract) => {
      queryClient.invalidateQueries({ queryKey: qk.job(contract.job_id) })
      queryClient.invalidateQueries({ queryKey: qk.jobBids(contract.job_id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}

export function useNoAwardJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ jobId, reason }: { jobId: number; reason: string }) =>
      contractsService.noAwardJob(jobId, reason),
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: qk.job(job.id) })
      queryClient.invalidateQueries({ queryKey: qk.jobBids(job.id) })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
}

export function useSubmitWorkUpdate() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ contractId, data }: { contractId: number; data: FormData }) =>
      contractsService.submitWorkUpdate(contractId, data),
    onSuccess: (update) => {
      queryClient.invalidateQueries({ queryKey: qk.contract(update.contract_id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}

export function useRequestRevision() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ contractId, reason }: { contractId: number; reason: string }) =>
      contractsService.requestRevision(contractId, reason),
    onSuccess: (contract) => {
      queryClient.invalidateQueries({ queryKey: qk.contract(contract.id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}

export function useAcceptCompletion() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (contractId: number) => contractsService.acceptCompletion(contractId),
    onSuccess: (contract) => {
      queryClient.invalidateQueries({ queryKey: qk.contract(contract.id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
      queryClient.invalidateQueries({ queryKey: qk.payments(contract.id) })
    },
  })
}
