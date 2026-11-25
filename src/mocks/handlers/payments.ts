import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import { calcDpAmounts } from '@/lib/payment'
import type { ApiResponse, Payment } from '@/types/api'

export const paymentsHandlers = [
  // GET /contracts/:id/payments
  http.get('*/contracts/:id/payments', ({ params }) => {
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
        { message: 'Anda tidak memiliki hak akses ke pembayaran kontrak ini.' },
        { status: 403 }
      )
    }

    const payments = db.payments.filter((p) => p.contract_id === contractId)

    const response: ApiResponse<Payment[]> = {
      data: payments,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // POST /contracts/:id/payments (Pencari Jasa records a manual payment)
  http.post('*/contracts/:id/payments', async ({ params, request }) => {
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
        { message: 'Hanya Pencari Jasa yang dapat mencatat pembayaran.' },
        { status: 403 }
      )
    }

    let stage: 'dp' | 'final' | 'full'
    let method: string
    let transactionReference: string
    let paidAt: string
    let proofUrl: string | null = null

    const contentType = request.headers.get('content-type') || ''
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      stage = (formData.get('stage') as 'dp' | 'final' | 'full') || 'full'
      method = (formData.get('method') as string) || 'bank_transfer'
      transactionReference = (formData.get('transaction_reference') as string) || ''
      paidAt = (formData.get('paid_at') as string) || ''
      const file = formData.get('proof')
      if (file && typeof file === 'object' && 'name' in file) {
        proofUrl = `https://placehold.co/600x400?text=${encodeURIComponent((file as File).name)}`
      }
    } else {
      const json = (await request.json()) as {
        stage?: 'dp' | 'final' | 'full'
        method?: string
        transaction_reference?: string
        paid_at?: string
        proof_url?: string
      }
      stage = json.stage || 'full'
      method = json.method || 'bank_transfer'
      transactionReference = json.transaction_reference || ''
      paidAt = json.paid_at || ''
      proofUrl = json.proof_url || null
    }

    // Validation
    const errors: Record<string, string[]> = {}
    if (!transactionReference || transactionReference.trim().length === 0) {
      errors.transaction_reference = ['Nomor referensi / bukti transfer wajib diisi.']
    }
    if (!paidAt) {
      errors.paid_at = ['Tanggal pembayaran wajib diisi.']
    } else {
      const paidDate = new Date(paidAt).getTime()
      if (paidDate > Date.now() + 24 * 3600 * 1000) {
        errors.paid_at = ['Tanggal pembayaran tidak boleh di masa depan.']
      }
    }
    if (!proofUrl) {
      errors.proof = ['Bukti transfer wajib diunggah.']
    }

    if (Object.keys(errors).length > 0) {
      return HttpResponse.json(
        { message: 'Data pencatatan pembayaran tidak valid.', errors },
        { status: 422 }
      )
    }

    // Find existing payment record for this stage
    let payment = db.payments.find(
      (p) => p.contract_id === contractId && p.stage === stage
    )

    if (payment) {
      payment.method = method
      payment.transaction_reference = transactionReference.trim()
      payment.paid_at = paidAt
      payment.proof_url = proofUrl
      payment.status = 'awaiting_confirmation'
      payment.rejection_reason = null
      payment.reject_reason = null
      payment.updated_at = new Date().toISOString()
    } else {
      // Calculate amount from contract scheme (NEVER from client request!)
      let calculatedAmount = contract.total_price
      const isDp =
        contract.payment_scheme === 'dp_percentage' ||
        (contract.payment_scheme as string) === 'dp_50_50'
      if (isDp) {
        const percent = contract.dp_percent ?? 50
        const { dpAmount, finalAmount } = calcDpAmounts(contract.total_price, percent)
        calculatedAmount = stage === 'dp' ? dpAmount : finalAmount
      }

      const nextId = db.payments.length ? Math.max(...db.payments.map((p) => p.id)) + 1 : 401
      payment = {
        id: nextId,
        contract_id: contractId,
        stage,
        amount: calculatedAmount,
        method,
        transaction_reference: transactionReference.trim(),
        paid_at: paidAt,
        proof_url: proofUrl,
        status: 'awaiting_confirmation',
        rejection_reason: null,
        reject_reason: null,
        confirmed_at: null,
        created_at: new Date().toISOString(),
      }
      db.payments.push(payment)
    }

    const response: ApiResponse<Payment> = {
      data: payment,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response, { status: 201 })
  }),

  // POST /payments/:id/confirm (Vendor confirms payment)
  http.post('*/payments/:id/confirm', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const paymentId = parseInt(params.id as string, 10)
    const payment = db.payments.find((p) => p.id === paymentId)

    if (!payment) {
      return HttpResponse.json({ message: 'Catatan pembayaran tidak ditemukan.' }, { status: 404 })
    }

    const contract = db.contracts.find((c) => c.id === payment.contract_id)
    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    if (contract.vendor_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Hanya Vendor pelaksana yang dapat mengonfirmasi penerimaan pembayaran.' },
        { status: 403 }
      )
    }

    if (payment.status !== 'awaiting_confirmation') {
      return HttpResponse.json(
        { message: 'Pembayaran sudah tidak dalam status menunggu konfirmasi.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    payment.status = 'confirmed'
    payment.confirmed_at = new Date().toISOString()
    payment.rejection_reason = null
    payment.reject_reason = null

    // Recalculate contract payments summary
    const allContractPayments = db.payments.filter((p) => p.contract_id === contract.id)
    const confirmedTotal = allContractPayments
      .filter((p) => p.status === 'confirmed')
      .reduce((sum, p) => sum + p.amount, 0)
    const outstanding = Math.max(0, contract.total_price - confirmedTotal)
    const nextPayment = allContractPayments.find((p) => p.status === 'awaiting_payment')

    contract.payments_summary = {
      confirmed_total: confirmedTotal,
      outstanding,
      next_payment_stage: nextPayment ? nextPayment.stage : null,
    }

    // Auto-close check:
    // If contract is completed (work accepted) and all required payments are confirmed:
    const isDp =
      contract.payment_scheme === 'dp_percentage' ||
      (contract.payment_scheme as string) === 'dp_50_50'
    const requiredStages = isDp ? ['dp', 'final'] : ['full']
    const allRequiredConfirmed = requiredStages.every((st) =>
      allContractPayments.some((p) => p.stage === st && p.status === 'confirmed')
    )

    if (contract.status === 'completed' && allRequiredConfirmed) {
      contract.status = 'closed'
      contract.updated_at = new Date().toISOString()
      const job = db.jobs.find((j) => j.id === contract.job_id)
      if (job) {
        job.status = 'contracted'
      }
    }

    const response: ApiResponse<Payment> = {
      data: payment,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // POST /payments/:id/reject (Vendor rejects payment)
  http.post('*/payments/:id/reject', async ({ params, request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const paymentId = parseInt(params.id as string, 10)
    const payment = db.payments.find((p) => p.id === paymentId)

    if (!payment) {
      return HttpResponse.json({ message: 'Catatan pembayaran tidak ditemukan.' }, { status: 404 })
    }

    const contract = db.contracts.find((c) => c.id === payment.contract_id)
    if (!contract) {
      return HttpResponse.json({ message: 'Kontrak tidak ditemukan.' }, { status: 404 })
    }

    if (contract.vendor_id !== db.currentUser.id) {
      return HttpResponse.json(
        { message: 'Hanya Vendor pelaksana yang dapat menolak pembayaran.' },
        { status: 403 }
      )
    }

    if (payment.status !== 'awaiting_confirmation') {
      return HttpResponse.json(
        { message: 'Pembayaran sudah tidak dalam status menunggu konfirmasi.', error_code: 'INVALID_STATE' },
        { status: 422 }
      )
    }

    const body = (await request.json()) as { reason?: string }
    if (!body.reason || body.reason.trim().length < 10) {
      return HttpResponse.json(
        {
          message: 'Alasan penolakan pembayaran wajib diisi minimal 10 karakter.',
          errors: { reason: ['Minimal 10 karakter.'] },
        },
        { status: 422 }
      )
    }

    payment.status = 'rejected'
    payment.rejection_reason = body.reason.trim()
    payment.reject_reason = body.reason.trim()

    const response: ApiResponse<Payment> = {
      data: payment,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),
]
