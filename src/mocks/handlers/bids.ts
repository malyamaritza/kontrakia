import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import type { ApiResponse, Bid } from '@/types/api'

export const bidsHandlers = [
  // POST /jobs/:id/bids (Place a bid)
  http.post('*/jobs/:id/bids', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    if (db.currentUser.role !== 'vendor') {
      return HttpResponse.json(
        {
          message: 'Hanya akun Vendor yang dapat mengajukan penawaran lelang.',
          error_code: 'OWN_JOB_FORBIDDEN',
        },
        { status: 403 }
      )
    }

    const jobId = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === jobId)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    // Rule: Requester cannot bid on their own job
    if (job.requester_id === db.currentUser.id) {
      return HttpResponse.json(
        {
          message: 'Anda tidak dapat menawar pekerjaan sendiri.',
          error_code: 'OWN_JOB_FORBIDDEN',
        },
        { status: 403 }
      )
    }

    // Rule 1: Auction must be 'open' and not expired
    if (job.status !== 'open' || Date.parse(job.ends_at) <= Date.now()) {
      return HttpResponse.json(
        {
          message: 'Lelang sudah ditutup.',
          error_code: 'AUCTION_CLOSED',
        },
        { status: 422 }
      )
    }

    const body = (await request.json()) as { amount?: number; message?: string }
    const amount = body.amount

    if (!amount || amount <= 0 || !Number.isInteger(amount)) {
      return HttpResponse.json(
        {
          message: 'Penawaran tidak memenuhi aturan lelang.',
          error_code: 'BID_NOT_VALID',
          errors: { amount: ['Nominal penawaran harus berupa angka bulat lebih dari Rp0.'] },
        },
        { status: 422 }
      )
    }

    // Rule 2: amount >= price_floor
    if (job.price_floor !== null && amount < job.price_floor) {
      return HttpResponse.json(
        {
          message: 'Penawaran di bawah harga batas bawah.',
          error_code: 'BID_BELOW_PRICE_FLOOR',
          errors: {
            amount: [`Penawaran minimal tidak boleh kurang dari Rp${job.price_floor.toLocaleString('id-ID')}.`],
          },
        },
        { status: 422 }
      )
    }

    // Rule 3: amount <= budget_max (if defined and first bid)
    if (job.current_lowest_amount === null || job.current_lowest_amount === undefined) {
      if (job.budget_max !== null && job.budget_max !== undefined && amount > job.budget_max) {
        return HttpResponse.json(
          {
            message: 'Penawaran melebihi batas harga maksimum.',
            error_code: 'BID_ABOVE_BUDGET_MAX',
            errors: {
              amount: [`Penawaran awal tidak boleh melebihi anggaran Rp${job.budget_max.toLocaleString('id-ID')}.`],
            },
          },
          { status: 422 }
        )
      }
    } else {
      // Rule 4: Subsequent bids MUST be strictly lower than current_lowest_amount
      if (amount >= job.current_lowest_amount) {
        return HttpResponse.json(
          {
            message: 'Penawaran harus lebih rendah dari harga terendah saat ini.',
            error_code: 'BID_NOT_LOWER_THAN_CURRENT_LOWEST',
            errors: {
              amount: [
                `Penawaran harus lebih murah dari Rp${job.current_lowest_amount.toLocaleString('id-ID')}.`,
              ],
            },
          },
          { status: 422 }
        )
      }
    }

    // Mark previous valid bids from this vendor on this job as 'superseded'
    db.bids.forEach((b) => {
      if (b.job_id === jobId && b.vendor_id === db.currentUser?.id && b.status === 'valid') {
        b.status = 'superseded'
      }
    })

    const newBid: Bid = {
      id: db.bids.length ? Math.max(...db.bids.map((b) => b.id)) + 1 : 201,
      job_id: jobId,
      vendor_id: db.currentUser.id,
      amount,
      message: body.message?.trim() || null,
      status: 'valid',
      submitted_at: new Date().toISOString(),
      vendor: {
        display_name: db.currentUser.profile.display_name,
        entity_type: db.currentUser.profile.entity_type,
        location: db.currentUser.profile.address || null,
      },
    }

    db.bids.unshift(newBid)

    // Update job lowest amount and count
    job.current_lowest_amount = amount
    job.bids_count = (job.bids_count || 0) + 1

    const response: ApiResponse<Bid> = {
      data: newBid,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response, { status: 201 })
  }),

  // GET /my/bids (Vendor's submitted bids)
  http.get('*/my/bids', ({ request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1', 10)
    const perPage = parseInt(url.searchParams.get('per_page') || '12', 10)

    const userBids = db.bids.filter((b) => b.vendor_id === db.currentUser?.id)

    // Attach job details to bids
    const enriched = userBids.map((b) => {
      const job = db.jobs.find((j) => j.id === b.job_id)
      return {
        ...b,
        job: job
          ? {
              id: job.id,
              title: job.title,
              status: job.status,
              ends_at: job.ends_at,
              current_lowest_amount: job.current_lowest_amount,
            }
          : undefined,
      }
    })

    const total = enriched.length
    const lastPage = Math.max(1, Math.ceil(total / perPage))
    const start = (page - 1) * perPage
    const paged = enriched.slice(start, start + perPage)

    const response: ApiResponse<Bid[]> = {
      data: paged,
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

  // GET /jobs/:id/bids (Job bids list for job owner / vendor)
  http.get('*/jobs/:id/bids', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const jobId = parseInt(params.id as string, 10)
    const jobBids = db.bids
      .filter((b) => b.job_id === jobId)
      .sort((a, b) => a.amount - b.amount)

    const response: ApiResponse<Bid[]> = {
      data: jobBids,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),
]
