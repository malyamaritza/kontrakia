import { http } from '@/lib/http'
import type { ApiResponse, Contract, Job, AwardBody, WorkUpdate } from '@/types/api'

export interface GetContractsParams {
  status?: string
  page?: number
  per_page?: number
}

export const contractsService = {
  async getContracts(params?: GetContractsParams): Promise<ApiResponse<Contract[]>> {
    const res = await http.get<ApiResponse<Contract[]>>('/contracts', { params })
    return res.data
  },

  async getContract(id: number): Promise<Contract> {
    const res = await http.get<ApiResponse<Contract>>(`/contracts/${id}`)
    return res.data.data
  },

  async approveContract(id: number): Promise<Contract> {
    const res = await http.post<ApiResponse<Contract>>(`/contracts/${id}/approve`)
    return res.data.data
  },

  async awardJob(jobId: number, body: AwardBody): Promise<Contract> {
    const res = await http.post<ApiResponse<Contract>>(`/jobs/${jobId}/award`, body)
    return res.data.data
  },

  async noAwardJob(jobId: number, reason: string): Promise<Job> {
    const res = await http.post<ApiResponse<Job>>(`/jobs/${jobId}/no-award`, { reason })
    return res.data.data
  },

  async submitWorkUpdate(contractId: number, data: FormData): Promise<WorkUpdate> {
    const res = await http.post<ApiResponse<WorkUpdate>>(`/contracts/${contractId}/updates`, data)
    return res.data.data
  },

  async requestRevision(contractId: number, reason: string): Promise<Contract> {
    const res = await http.post<ApiResponse<Contract>>(`/contracts/${contractId}/request-revision`, { reason })
    return res.data.data
  },

  async acceptCompletion(contractId: number): Promise<Contract> {
    const res = await http.post<ApiResponse<Contract>>(`/contracts/${contractId}/accept-completion`)
    return res.data.data
  },
}
