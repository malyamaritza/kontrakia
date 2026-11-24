import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import type { ApiResponse, Category } from '@/types/api'

export const generalHandlers = [
  http.get('/sanctum/csrf-cookie', () => {
    return new HttpResponse(null, {
      status: 204,
      headers: {
        'Set-Cookie': 'XSRF-TOKEN=mock-xsrf-token; Path=/; SameSite=Lax',
      },
    })
  }),

  http.get('*/categories', () => {
    const response: ApiResponse<Category[]> = {
      data: db.categories,
      meta: {
        timestamp: new Date().toISOString(),
      },
    }
    return HttpResponse.json(response)
  }),
]
