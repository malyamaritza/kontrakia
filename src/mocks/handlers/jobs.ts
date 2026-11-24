import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import type { ApiResponse, Job } from '@/types/api'

export const jobsHandlers = [
  // GET /jobs
  http.get('*/jobs', ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1', 10)
    const perPage = parseInt(url.searchParams.get('per_page') || '12', 10)
    const q = url.searchParams.get('q')?.toLowerCase()
    const categoryId = url.searchParams.get('category_id')
    const location = url.searchParams.get('location')?.toLowerCase()
    const status = url.searchParams.get('status')
    const sort = url.searchParams.get('sort') || '-created_at'
    const mine = url.searchParams.get('mine') === '1'

    let filtered = [...db.jobs]

    // If 'mine' param is requested, filter by current logged in user
    if (mine) {
      if (!db.currentUser) {
        return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
      }
      filtered = filtered.filter((j) => j.requester_id === db.currentUser?.id)
    } else {
      // Public listing only shows 'open' or 'closed' (default open if not specified)
      if (status) {
        filtered = filtered.filter((j) => j.status === status)
      } else {
        filtered = filtered.filter((j) => j.status === 'open' || j.status === 'closed')
      }
    }

    if (q) {
      filtered = filtered.filter(
        (j) => j.title.toLowerCase().includes(q) || j.description.toLowerCase().includes(q)
      )
    }

    if (categoryId) {
      const catIdNum = parseInt(categoryId, 10)
      filtered = filtered.filter((j) => j.category_id === catIdNum)
    }

    if (location) {
      filtered = filtered.filter((j) => j.location.toLowerCase().includes(location))
    }

    // Sort
    if (sort === 'ends_at') {
      filtered.sort((a, b) => Date.parse(a.ends_at) - Date.parse(b.ends_at))
    } else if (sort === 'current_lowest_amount') {
      filtered.sort(
        (a, b) => (a.current_lowest_amount || Infinity) - (b.current_lowest_amount || Infinity)
      )
    } else {
      // default -created_at
      filtered.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    }

    const total = filtered.length
    const lastPage = Math.max(1, Math.ceil(total / perPage))
    const start = (page - 1) * perPage
    const paged = filtered.slice(start, start + perPage)

    // Ensure category details are attached
    const enriched = paged.map((job) => {
      const category = db.categories.find((c) => c.id === job.category_id)
      return {
        ...job,
        category: category ? { id: category.id, name: category.name } : job.category,
      }
    })

    const response: ApiResponse<Job[]> = {
      data: enriched,
      meta: {
        timestamp: new Date().toISOString(),
        current_page: page,
        last_page: lastPage,
        per_page: perPage,
        total,
      },
    }

    return HttpResponse.json(response)
  }),

  // GET /jobs/:id
  http.get('*/jobs/:id', ({ params }) => {
    const id = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === id)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    const category = db.categories.find((c) => c.id === job.category_id)
    const enriched: Job = {
      ...job,
      category: category ? { id: category.id, name: category.name } : job.category,
    }

    const response: ApiResponse<Job> = {
      data: enriched,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),
]
