import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { env } from '@/config/env'
import { setServerTimestamp } from '@/lib/serverTime'
import { AppApiError } from '@/lib/errors'
import type { ApiError, ApiResponse } from '@/types/api'

export const http = axios.create({
  baseURL: env.API_BASE_URL,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  headers: {
    Accept: 'application/json',
  },
})

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

http.interceptors.response.use(
  (response) => {
    // Record server timestamp if present
    const data = response.data as ApiResponse<unknown> | undefined
    if (data?.meta?.timestamp) {
      setServerTimestamp(data.meta.timestamp)
    }
    return response
  },
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as RetryConfig | undefined
    const status = error.response?.status

    // 419 CSRF token mismatch / expired -> retry once
    if (status === 419 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        await http.get('/sanctum/csrf-cookie', { baseURL: '' })
        return http(originalRequest)
      } catch {
        return Promise.reject(new AppApiError(419, error.response?.data))
      }
    }

    if (status === 401) {
      // Clear or redirect could be triggered here or handled by auth provider
    }

    return Promise.reject(new AppApiError(status || 0, error.response?.data))
  }
)
