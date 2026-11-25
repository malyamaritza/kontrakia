import { http } from '@/lib/http'
import type { Job, ApiResponse, Category } from '@/types/api'

export interface GetJobsParams {
  page?: number
  per_page?: number
  q?: string
  category_id?: number | string
  location?: string
  status?: string
  sort?: string
  mine?: number
}

export interface CreateJobPayload {
  title: string
  category_id: number
  description: string
  scope_of_work: string
  quantity?: number | null
  location: string
  deadline: string
  budget_max?: number | null
  price_floor: number
  ends_at: string
  payment_scheme: 'full_after_completion' | 'dp_percentage'
  reference_file?: File | null
}

export const jobsService = {
  async getCategories(): Promise<Category[]> {
    const res = await http.get<ApiResponse<Category[]>>('/categories')
    return res.data.data
  },

  async getJobs(params?: GetJobsParams): Promise<ApiResponse<Job[]>> {
    const res = await http.get<ApiResponse<Job[]>>('/jobs', { params })
    return res.data
  },

  async getJob(id: number): Promise<Job> {
    const res = await http.get<ApiResponse<Job>>(`/jobs/${id}`)
    return res.data.data
  },

  async createJob(payload: CreateJobPayload): Promise<Job> {
    const formData = new FormData()
    formData.append('title', payload.title)
    formData.append('category_id', String(payload.category_id))
    formData.append('description', payload.description)
    formData.append('scope_of_work', payload.scope_of_work)
    if (payload.quantity) formData.append('quantity', String(payload.quantity))
    formData.append('location', payload.location)
    formData.append('deadline', payload.deadline)
    if (payload.budget_max) formData.append('budget_max', String(payload.budget_max))
    formData.append('price_floor', String(payload.price_floor))
    formData.append('ends_at', payload.ends_at)
    formData.append('payment_scheme', payload.payment_scheme)
    if (payload.reference_file) {
      formData.append('reference_file', payload.reference_file)
    }

    const res = await http.post<ApiResponse<Job>>('/jobs', formData)
    return res.data.data
  },

  async updateJob(id: number, payload: Partial<CreateJobPayload>): Promise<Job> {
    const res = await http.put<ApiResponse<Job>>(`/jobs/${id}`, payload)
    return res.data.data
  },

  async publishJob(id: number): Promise<Job> {
    const res = await http.post<ApiResponse<Job>>(`/jobs/${id}/publish`)
    return res.data.data
  },

  async cancelJob(id: number, reason: string): Promise<Job> {
    const res = await http.post<ApiResponse<Job>>(`/jobs/${id}/cancel`, { reason })
    return res.data.data
  },
}
