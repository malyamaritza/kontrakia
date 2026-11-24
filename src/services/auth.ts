import { http } from '@/lib/http'
import type { Me, Profile, ApiResponse } from '@/types/api'

export interface LoginParams {
  email: string
  password: string
}

export interface RegisterParams {
  role: 'requester' | 'vendor'
  entity_type: 'individual' | 'business'
  name: string
  email: string
  password: string
  password_confirmation: string
  display_name: string
  phone: string
  address: string
  description?: string
}

export const authService = {
  async getCsrfCookie(): Promise<void> {
    await http.get('/sanctum/csrf-cookie', { baseURL: '' })
  },

  async login(params: LoginParams): Promise<Me> {
    await this.getCsrfCookie()
    const res = await http.post<ApiResponse<Me>>('/auth/login', params)
    return res.data.data
  },

  async register(params: RegisterParams): Promise<Me> {
    await this.getCsrfCookie()
    const res = await http.post<ApiResponse<Me>>('/auth/register', params)
    return res.data.data
  },

  async logout(): Promise<void> {
    await http.post('/auth/logout')
  },

  async getMe(): Promise<Me> {
    const res = await http.get<ApiResponse<Me>>('/me')
    return res.data.data
  },

  async updateProfile(profile: Partial<Profile>): Promise<Me> {
    const res = await http.put<ApiResponse<Me>>('/me/profile', profile)
    return res.data.data
  },
}
