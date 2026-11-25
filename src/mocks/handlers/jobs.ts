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
      if (status) {
        filtered = filtered.filter((j) => j.status === status)
      }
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

  // POST /jobs (Create draft job)
  http.post('*/jobs', async ({ request }) => {
    if (!db.currentUser || db.currentUser.role !== 'requester') {
      return HttpResponse.json({ message: 'Hanya Pencari Jasa yang dapat membuat pekerjaan.' }, { status: 403 })
    }

    let payload: Partial<Job> = {}
    const contentType = request.headers.get('content-type') || ''
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      payload = {
        title: formData.get('title') as string,
        category_id: parseInt(formData.get('category_id') as string, 10),
        description: formData.get('description') as string,
        scope_of_work: formData.get('scope_of_work') as string,
        quantity: formData.get('quantity') ? parseInt(formData.get('quantity') as string, 10) : null,
        location: formData.get('location') as string,
        deadline: formData.get('deadline') as string,
        budget_max: formData.get('budget_max') ? parseInt(formData.get('budget_max') as string, 10) : null,
        price_floor: parseInt(formData.get('price_floor') as string, 10),
        ends_at: formData.get('ends_at') as string,
        payment_scheme: (formData.get('payment_scheme') as 'full_after_completion' | 'dp_percentage' | 'dp_50_50') || 'full_after_completion',
      }
    } else {
      payload = (await request.json()) as Partial<Job>
    }

    const category = db.categories.find((c) => c.id === payload.category_id)
    const newJob: Job = {
      id: db.jobs.length ? Math.max(...db.jobs.map((j) => j.id)) + 1 : 101,
      requester_id: db.currentUser.id,
      category_id: payload.category_id || 1,
      category: category ? { id: category.id, name: category.name } : undefined,
      title: payload.title || '',
      description: payload.description || '',
      scope_of_work: payload.scope_of_work || '',
      quantity: payload.quantity || null,
      location: payload.location || '',
      deadline: payload.deadline || '',
      budget_max: payload.budget_max || null,
      price_floor: payload.price_floor || 100000,
      payment_scheme: payload.payment_scheme || 'full_after_completion',
      status: 'draft',
      ends_at: payload.ends_at || '',
      reference_file_url: null,
      cancellation_reason: null,
      created_at: new Date().toISOString(),
      bids_count: 0,
      current_lowest_amount: null,
      requester: {
        display_name: db.currentUser.profile.display_name,
        entity_type: db.currentUser.profile.entity_type,
        location: db.currentUser.profile.address || payload.location || '',
      },
    }

    db.jobs.unshift(newJob)

    return HttpResponse.json({ data: newJob, meta: { timestamp: new Date().toISOString() } }, { status: 201 })
  }),

  // PUT /jobs/:id (Update draft job)
  http.put('*/jobs/:id', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const id = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === id)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    if (job.requester_id !== db.currentUser.id) {
      return HttpResponse.json({ message: 'Anda tidak memiliki hak mengubah pekerjaan ini.' }, { status: 403 })
    }

    if (job.status !== 'draft') {
      return HttpResponse.json({ message: 'Hanya draft pekerjaan yang dapat diubah.' }, { status: 422 })
    }

    const payload = (await request.json()) as Partial<Job>
    const category = payload.category_id ? db.categories.find((c) => c.id === payload.category_id) : job.category

    Object.assign(job, {
      ...payload,
      category: category ? { id: category.id, name: category.name } : job.category,
    })

    return HttpResponse.json({ data: job, meta: { timestamp: new Date().toISOString() } })
  }),

  // POST /jobs/:id/publish (Publish draft to open)
  http.post('*/jobs/:id/publish', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const id = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === id)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    if (job.requester_id !== db.currentUser.id) {
      return HttpResponse.json({ message: 'Anda tidak memiliki akses mempublikasikan pekerjaan ini.' }, { status: 403 })
    }

    if (job.status !== 'draft') {
      return HttpResponse.json({ message: 'Pekerjaan ini sudah pernah dipublikasikan sebelumnya.' }, { status: 422 })
    }

    job.status = 'open'

    return HttpResponse.json({ data: job, meta: { timestamp: new Date().toISOString() } })
  }),

  // POST /jobs/:id/cancel (Cancel job with reason)
  http.post('*/jobs/:id/cancel', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const id = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === id)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    if (job.requester_id !== db.currentUser.id) {
      return HttpResponse.json({ message: 'Anda bukan pemilik pekerjaan ini.' }, { status: 403 })
    }

    if (job.status === 'contracted' || job.status === 'cancelled') {
      return HttpResponse.json({ message: 'Pekerjaan dengan status ini tidak dapat dibatalkan.' }, { status: 422 })
    }

    const body = (await request.json()) as { reason: string }
    if (!body.reason || body.reason.trim().length < 10) {
      return HttpResponse.json(
        {
          message: 'Alasan pembatalan wajib diisi minimal 10 karakter.',
          errors: { reason: ['Alasan pembatalan minimal 10 karakter.'] },
        },
        { status: 422 }
      )
    }

    job.status = 'cancelled'
    job.cancellation_reason = body.reason.trim()

    return HttpResponse.json({ data: job, meta: { timestamp: new Date().toISOString() } })
  }),
]
