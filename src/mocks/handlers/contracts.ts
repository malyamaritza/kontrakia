import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import { calcDpAmounts, isValidDpPercent } from '@/lib/payment'
import type { ApiResponse, Contract, AwardBody, ContractParty, Payment, WorkUpdate } from '@/types/api'

export const contractsHandlers = [
  // POST /jobs/:id/award (Award a job to a selected bid)
  http.post('*/jobs/:id/award', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    if (db.currentUser.role !== 'requester') {
      return HttpResponse.json(
        { message: 'Hanya Pencari Jasa yang dapat memilih pemenang lelang.' },
        { status: 403 }
      )
    }

    const jobId = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === jobId)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    if (job.requester_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Anda bukan pemilik pekerjaan ini.' },
        { status: 403 }
      )
    }

    if (job.status === 'contracted' || job.status === 'cancelled') {
      return HttpResponse.json(
        { message: 'Pekerjaan sudah tidak dapat dipilihkan pemenang.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    const body = (await request.json()) as AwardBody
    const selectedBid = db.bids.find((b) => b.id === body.bid_id && b.job_id === jobId)

    if (!selectedBid) {
      return HttpResponse.json(
        { message: 'Penawaran yang dipilih tidak ditemukan pada pekerjaan ini.' },
        { status: 422 }
      )
    }

    // Check if selected bid is lowest valid bid
    const validBids = db.bids
      .filter((b) => b.job_id === jobId && b.status === 'valid')
      .sort((a, b) => a.amount - b.amount)

    const lowestValidBid = validBids[0]

    if (lowestValidBid && selectedBid.id !== lowestValidBid.id && selectedBid.amount > lowestValidBid.amount) {
      if (!body.skip_reason || body.skip_reason.trim().length < 10) {
        return HttpResponse.json(
          {
            message: 'Alasan memilih bukan penawaran terendah wajib diisi (minimal 10 karakter).',
            error_code: 'SKIP_REASON_REQUIRED',
            errors: {
              skip_reason: ['Wajib diisi minimal 10 karakter bila tidak memilih penawaran terendah.'],
            },
          },
          { status: 422 }
        )
      }
    }

    // Find vendor user
    const vendorUser = db.users.find((u) => u.id === selectedBid.vendor_id)
    const requesterParty: ContractParty = {
      id: db.currentUser.id,
      display_name: db.currentUser.profile.display_name,
      entity_type: db.currentUser.profile.entity_type,
      phone: db.currentUser.profile.phone,
      location: db.currentUser.profile.address,
      description: db.currentUser.profile.description,
    }

    const vendorParty: ContractParty = {
      id: selectedBid.vendor_id,
      display_name: vendorUser?.profile.display_name || selectedBid.vendor?.display_name || 'Vendor',
      entity_type: vendorUser?.profile.entity_type || selectedBid.vendor?.entity_type || 'individual',
      phone: vendorUser?.profile.phone || '081298765432',
      location: vendorUser?.profile.address || selectedBid.vendor?.location || 'Indonesia',
      description: vendorUser?.profile.description,
    }

    const isDp = body.payment_scheme === 'dp_percentage' || (body.payment_scheme as string) === 'dp_50_50'
    const dpPercent = isDp ? (body.dp_percent ?? 50) : null

    if (isDp && !isValidDpPercent(dpPercent)) {
      return HttpResponse.json(
        {
          message: 'Persentase DP harus bilangan bulat antara 10 dan 90.',
          error_code: 'DP_PERCENT_INVALID',
          errors: {
            dp_percent: ['Persentase DP harus bilangan bulat antara 10 dan 90.'],
          },
        },
        { status: 422 }
      )
    }

    const scheme: Contract['payment_scheme'] = isDp ? 'dp_percentage' : 'full_after_completion'
    const totalPrice = selectedBid.amount
    const { dpAmount, finalAmount } = isDp
      ? calcDpAmounts(totalPrice, dpPercent!)
      : { dpAmount: null, finalAmount: totalPrice }

    const contractId = db.contracts.length ? Math.max(...db.contracts.map((c) => c.id)) + 1 : 301

    const newContract: Contract = {
      id: contractId,
      job_id: job.id,
      requester_id: job.requester_id,
      vendor_id: selectedBid.vendor_id,
      selected_bid_id: selectedBid.id,
      total_price: totalPrice,
      payment_scheme: scheme,
      dp_percent: dpPercent,
      dp_amount: dpAmount,
      final_amount: finalAmount,
      deadline: job.deadline,
      scope_snapshot: {
        title: job.title,
        category: job.category?.name || 'Umum',
        description: job.description,
        scope_of_work: job.scope_of_work,
        quantity: job.quantity,
        location: job.location,
      },
      status: 'awaiting_approval',
      requester_approved_at: new Date().toISOString(),
      vendor_approved_at: null,
      created_at: new Date().toISOString(),
      job: {
        id: job.id,
        title: job.title,
        location: job.location,
        status: 'awarded',
      },
      requester: requesterParty,
      vendor: vendorParty,
      work_updates: [],
      payments_summary: {
        confirmed_total: 0,
        outstanding: totalPrice,
        next_payment_stage: isDp ? 'dp' : 'full',
      },
    }

    db.contracts.unshift(newContract)

    // Update job status to awarded
    job.status = 'awarded'

    // Mark winner
    selectedBid.is_winner = true

    // Generate payments in db
    let nextPaymentId = db.payments.length ? Math.max(...db.payments.map((p) => p.id)) + 1 : 401
    if (isDp && dpAmount) {
      const dpPayment: Payment = {
        id: nextPaymentId++,
        contract_id: contractId,
        stage: 'dp',
        amount: dpAmount,
        method: '',
        transaction_reference: '',
        paid_at: '',
        proof_url: '',
        status: 'awaiting_payment',
        rejection_reason: null,
        confirmed_at: null,
        created_at: new Date().toISOString(),
      }
      const finalPayment: Payment = {
        id: nextPaymentId,
        contract_id: contractId,
        stage: 'final',
        amount: finalAmount,
        method: '',
        transaction_reference: '',
        paid_at: '',
        proof_url: '',
        status: 'not_due',
        rejection_reason: null,
        confirmed_at: null,
        created_at: new Date().toISOString(),
      }
      db.payments.push(dpPayment, finalPayment)
    } else {
      const fullPayment: Payment = {
        id: nextPaymentId,
        contract_id: contractId,
        stage: 'full',
        amount: totalPrice,
        method: '',
        transaction_reference: '',
        paid_at: '',
        proof_url: '',
        status: 'not_due',
        rejection_reason: null,
        confirmed_at: null,
        created_at: new Date().toISOString(),
      }
      db.payments.push(fullPayment)
    }

    const response: ApiResponse<Contract> = {
      data: newContract,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response, { status: 201 })
  }),

  // POST /jobs/:id/no-award (No winner chosen)
  http.post('*/jobs/:id/no-award', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const jobId = parseInt(params.id as string, 10)
    const job = db.jobs.find((j) => j.id === jobId)

    if (!job) {
      return HttpResponse.json({ message: 'Pekerjaan tidak ditemukan.' }, { status: 404 })
    }

    if (job.requester_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Anda bukan pemilik pekerjaan ini.' },
        { status: 403 }
      )
    }

    const body = (await request.json()) as { reason?: string }
    if (!body.reason || body.reason.trim().length < 10) {
      return HttpResponse.json(
        {
          message: 'Alasan penutupan tanpa pemenang wajib diisi (minimal 10 karakter).',
          errors: { reason: ['Alasan minimal 10 karakter.'] },
        },
        { status: 422 }
      )
    }

    job.status = 'no_award'
    job.cancellation_reason = body.reason.trim()

    const response: ApiResponse<typeof job> = {
      data: job,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // GET /contracts (List contracts for current user)
  http.get('*/contracts', ({ request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const url = new URL(request.url)
    const statusParam = url.searchParams.get('status')
    const page = parseInt(url.searchParams.get('page') || '1', 10)
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10)

    let userContracts = db.contracts.filter(
      (c) => c.requester_id === db.currentUser?.id || c.vendor_id === db.currentUser?.id
    )

    if (statusParam) {
      const allowedStatuses = statusParam.split(',')
      userContracts = userContracts.filter((c) => allowedStatuses.includes(c.status))
    }

    const total = userContracts.length
    const lastPage = Math.max(1, Math.ceil(total / perPage))
    const start = (page - 1) * perPage
    const paged = userContracts.slice(start, start + perPage)

    const response: ApiResponse<Contract[]> = {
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

  // GET /contracts/:id (Detail contract)
  http.get('*/contracts/:id', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const contractId = parseInt(params.id as string, 10)
    const contract = db.contracts.find((c) => c.id === contractId)

    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    if (contract.requester_id !== db.currentUser.id && contract.vendor_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Anda tidak memiliki hak akses ke kontrak ini.' },
        { status: 403 }
      )
    }

    // Recalculate payments summary
    const contractPayments = db.payments.filter((p) => p.contract_id === contractId)
    const confirmedTotal = contractPayments
      .filter((p) => p.status === 'confirmed')
      .reduce((sum, p) => sum + p.amount, 0)
    const outstanding = Math.max(0, contract.total_price - confirmedTotal)
    const nextPayment = contractPayments.find((p) => p.status === 'awaiting_payment')

    contract.payments_summary = {
      confirmed_total: confirmedTotal,
      outstanding,
      next_payment_stage: nextPayment ? nextPayment.stage : null,
    }

    // Attach work updates sorted newest first
    contract.work_updates = db.workUpdates
      .filter((w) => w.contract_id === contractId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    const response: ApiResponse<Contract> = {
      data: contract,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // POST /contracts/:id/approve (Approve contract by requester or vendor)
  http.post('*/contracts/:id/approve', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const contractId = parseInt(params.id as string, 10)
    const contract = db.contracts.find((c) => c.id === contractId)

    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    const isRequester = contract.requester_id === db.currentUser.id
    const isVendor = contract.vendor_id === db.currentUser.id

    if (!isRequester && !isVendor) {
      return HttpResponse.json(
        { message: 'Anda bukan pihak yang terlibat dalam kontrak ini.' },
        { status: 403 }
      )
    }

    if (contract.status !== 'awaiting_approval') {
      return HttpResponse.json(
        { message: 'Kontrak sudah tidak dalam tahap menunggu persetujuan.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    const now = new Date().toISOString()
    if (isRequester) {
      contract.requester_approved_at = now
    }
    if (isVendor) {
      contract.vendor_approved_at = now
    }

    // If both parties approved, activate contract!
    if (contract.requester_approved_at && contract.vendor_approved_at) {
      contract.status = 'active'
      const job = db.jobs.find((j) => j.id === contract.job_id)
      if (job) {
        job.status = 'contracted'
      }
      if (contract.job) {
        contract.job.status = 'contracted'
      }

      // If dp scheme, ensure dp payment is awaiting_payment
      if (contract.payment_scheme === 'dp_percentage' || (contract.payment_scheme as string) === 'dp_50_50') {
        const dpPayment = db.payments.find(
          (p) => p.contract_id === contract.id && p.stage === 'dp'
        )
        if (dpPayment && dpPayment.status === 'not_due') {
          dpPayment.status = 'awaiting_payment'
        }
      }
    }

    const response: ApiResponse<Contract> = {
      data: contract,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // POST /contracts/:id/updates (Submit work progress or completion by vendor)
  http.post('*/contracts/:id/updates', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const contractId = parseInt(params.id as string, 10)
    const contract = db.contracts.find((c) => c.id === contractId)

    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    if (contract.vendor_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Hanya Vendor pelaksana yang dapat mengirimkan pembaruan pekerjaan.' },
        { status: 403 }
      )
    }

    // DP Gate check
    const contractPayments = db.payments.filter((p) => p.contract_id === contractId)
    const confirmedTotal = contractPayments
      .filter((p) => p.status === 'confirmed')
      .reduce((sum, p) => sum + p.amount, 0)
    const dpOk =
      contract.payment_scheme === 'full_after_completion' ||
      confirmedTotal >= (contract.dp_amount ?? 0)

    if (!dpOk) {
      return HttpResponse.json(
        {
          message: 'Menunggu DP dikonfirmasi sebelum Anda mulai bekerja.',
          error_code: 'DP_NOT_CONFIRMED',
        },
        { status: 422 }
      )
    }

    if (!['active', 'in_progress', 'revision_requested'].includes(contract.status)) {
      return HttpResponse.json(
        { message: 'Status kontrak tidak mengizinkan pengiriman pembaruan pekerjaan.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    let updateType: 'progress' | 'completion'
    let description: string
    let attachmentUrl: string | null = null

    const contentType = request.headers.get('content-type') || ''
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      updateType = (formData.get('update_type') as 'progress' | 'completion') || 'progress'
      description = (formData.get('description') as string) || ''
      const file = formData.get('attachment')
      if (file && typeof file === 'object' && 'name' in file) {
        attachmentUrl = `https://placehold.co/800x600?text=${encodeURIComponent((file as File).name)}`
      }
    } else {
      const json = (await request.json()) as {
        update_type?: 'progress' | 'completion'
        description?: string
        attachment_url?: string
      }
      updateType = json.update_type || 'progress'
      description = json.description || ''
      attachmentUrl = json.attachment_url || null
    }

    if (!description || description.trim().length < 10) {
      return HttpResponse.json(
        {
          message: 'Deskripsi pembaruan pekerjaan wajib diisi minimal 10 karakter.',
          errors: { description: ['Minimal 10 karakter.'] },
        },
        { status: 422 }
      )
    }

    if (updateType === 'completion' && !attachmentUrl) {
      return HttpResponse.json(
        {
          message: 'Lampiran hasil pekerjaan wajib diunggah untuk pengajuan selesai.',
          errors: { attachment: ['Lampiran hasil pekerjaan wajib diunggah.'] },
        },
        { status: 422 }
      )
    }

    const newUpdate: WorkUpdate = {
      id: db.workUpdates.length ? Math.max(...db.workUpdates.map((w) => w.id)) + 1 : 501,
      contract_id: contractId,
      created_by: {
        id: db.currentUser.id,
        display_name: db.currentUser.profile.display_name,
        role: 'vendor',
      },
      user_id: db.currentUser.id,
      description: description.trim(),
      message: description.trim(),
      attachment_url: attachmentUrl,
      update_type: updateType,
      created_at: new Date().toISOString(),
    }

    db.workUpdates.unshift(newUpdate)

    if (updateType === 'progress') {
      contract.status = 'in_progress'
    } else if (updateType === 'completion') {
      contract.status = 'awaiting_acceptance'
    }

    const response: ApiResponse<WorkUpdate> = {
      data: newUpdate,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response, { status: 201 })
  }),

  // POST /contracts/:id/request-revision (Requester requests revision)
  http.post('*/contracts/:id/request-revision', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const contractId = parseInt(params.id as string, 10)
    const contract = db.contracts.find((c) => c.id === contractId)

    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    if (contract.requester_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Hanya Pencari Jasa yang dapat meminta perbaikan hasil pekerjaan.' },
        { status: 403 }
      )
    }

    if (contract.status !== 'awaiting_acceptance') {
      return HttpResponse.json(
        { message: 'Hasil pekerjaan belum diserahkan atau sudah tidak dalam tahap menunggu penerimaan.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    const body = (await request.json()) as { reason?: string }
    if (!body.reason || body.reason.trim().length < 10) {
      return HttpResponse.json(
        {
          message: 'Alasan permintaan perbaikan wajib diisi minimal 10 karakter.',
          errors: { reason: ['Alasan minimal 10 karakter.'] },
        },
        { status: 422 }
      )
    }

    contract.status = 'revision_requested'

    const revisionUpdate: WorkUpdate = {
      id: db.workUpdates.length ? Math.max(...db.workUpdates.map((w) => w.id)) + 1 : 501,
      contract_id: contractId,
      created_by: {
        id: db.currentUser.id,
        display_name: db.currentUser.profile.display_name,
        role: 'requester',
      },
      user_id: db.currentUser.id,
      description: body.reason.trim(),
      message: body.reason.trim(),
      attachment_url: null,
      update_type: 'revision_request',
      created_at: new Date().toISOString(),
    }

    db.workUpdates.unshift(revisionUpdate)

    const response: ApiResponse<Contract> = {
      data: contract,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // POST /contracts/:id/accept-completion (Requester accepts completion)
  http.post('*/contracts/:id/accept-completion', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const contractId = parseInt(params.id as string, 10)
    const contract = db.contracts.find((c) => c.id === contractId)

    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    if (contract.requester_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Hanya Pencari Jasa yang dapat menerima hasil pekerjaan.' },
        { status: 403 }
      )
    }

    if (contract.status !== 'awaiting_acceptance') {
      return HttpResponse.json(
        { message: 'Hasil pekerjaan belum dalam tahap menunggu penerimaan.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    contract.status = 'completed'

    // Open final/full payment -> status becomes 'awaiting_payment'
    const finalPayment = db.payments.find(
      (p) => p.contract_id === contract.id && (p.stage === 'final' || p.stage === 'full')
    )
    if (finalPayment) {
      finalPayment.status = 'awaiting_payment'
    }

    const response: ApiResponse<Contract> = {
      data: contract,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),
]
