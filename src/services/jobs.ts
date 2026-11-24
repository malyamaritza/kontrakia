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
}
