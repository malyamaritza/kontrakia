import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import type {
  ApiResponse,
  RequesterDashboard,
  VendorDashboard,
  AppNotification,
  DashboardActionItem,
} from '@/types/api'

export const dashboardHandlers = [
  // GET /requester/dashboard
  http.get('*/requester/dashboard', () => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const userId = db.currentUser.id
    const myJobs = db.jobs.filter((j) => j.requester_id === userId)
    const myContracts = db.contracts.filter((c) => c.requester_id === userId)
    const myContractIds = myContracts.map((c) => c.id)
    const myPayments = db.payments.filter((p) => myContractIds.includes(p.contract_id))

    const activeJobs = myJobs.filter((j) => ['open', 'evaluating'].includes(j.status))
    const awaitingEvaluation = myJobs.filter(
      (j) =>
        (j.status === 'open' || j.status === 'evaluating') &&
        (j.bids_count || 0) > 0
    )
    const activeContracts = myContracts.filter((c) =>
      ['active', 'in_progress', 'awaiting_acceptance', 'revision_requested', 'awaiting_approval'].includes(
        c.status
      )
    )

    // Build Action Items
    const actionItems: DashboardActionItem[] = []

    // 1. Awaiting requester approval
    myContracts
      .filter((c) => c.status === 'awaiting_approval' && !c.requester_approved_at)
      .forEach((c) => {
        actionItems.push({
          id: `approve-${c.id}`,
          title: `Kontrak #${c.id} Menunggu Persetujuan Anda`,
          description: `Pekerjaan "${c.job?.title || 'Pekerjaan'}" menunggu persetujuan Anda sebelum pekerjaan dimulai.`,
          action_url: `/requester/contracts/${c.id}`,
          action_label: 'Tinjau & Setujui',
          type: 'approval',
          badge_tone: 'warning',
        })
      })

    // 2. Awaiting acceptance (vendor submitted work)
    myContracts
      .filter((c) => c.status === 'awaiting_acceptance')
      .forEach((c) => {
        actionItems.push({
          id: `accept-${c.id}`,
          title: `Hasil Pekerjaan Kontrak #${c.id} Siap Ditinjau`,
          description: `Vendor telah menyerahkan hasil akhir untuk "${c.job?.title || 'Pekerjaan'}". Harap periksa dan terima atau minta perbaikan.`,
          action_url: `/requester/contracts/${c.id}`,
          action_label: 'Tinjau Hasil',
          type: 'acceptance',
          badge_tone: 'brand',
        })
      })

    // 3. Payments rejected or awaiting payment
    myPayments
      .filter((p) => p.status === 'rejected')
      .forEach((p) => {
        const c = myContracts.find((ct) => ct.id === p.contract_id)
        actionItems.push({
          id: `pay-rejected-${p.id}`,
          title: `Bukti Pembayaran Ditolak oleh Vendor`,
          description: `Pembayaran ${p.stage.toUpperCase()} untuk kontrak "${c?.job?.title || 'Pekerjaan'}" ditolak: "${p.rejection_reason || 'Alasan tidak dicantumkan'}". Harap catat ulang.`,
          action_url: `/requester/contracts/${p.contract_id}`,
          action_label: 'Catat Ulang',
          type: 'payment',
          badge_tone: 'danger',
        })
      })

    // 4. Jobs awaiting evaluation (ends_at passed or has bids)
    myJobs
      .filter((j) => j.status === 'open' && (j.bids_count || 0) > 0)
      .forEach((j) => {
        actionItems.push({
          id: `evaluate-${j.id}`,
          title: `Evaluasi ${j.bids_count} Penawaran Masuk`,
          description: `Pekerjaan "${j.title}" telah menerima ${j.bids_count} penawaran vendor. Anda dapat meninjau dan memilih pemenang.`,
          action_url: `/requester/jobs/${j.id}`,
          action_label: 'Evaluasi Penawaran',
          type: 'auction',
          badge_tone: 'info',
        })
      })

    const closingSoon = myJobs
      .filter((j) => j.status === 'open')
      .sort((a, b) => new Date(a.ends_at).getTime() - new Date(b.ends_at).getTime())
      .slice(0, 5)

    const data: RequesterDashboard = {
      active_jobs_count: activeJobs.length,
      awaiting_evaluation_count: awaitingEvaluation.length,
      active_contracts_count: activeContracts.length,
      action_needed_count: actionItems.length,
      action_items: actionItems,
      needs_action: actionItems.map((ai) => ({
        id: String(ai.id),
        kind:
          ai.type === 'approval'
            ? 'approve_contract'
            : ai.type === 'acceptance'
            ? 'accept_result'
            : ai.type === 'payment'
            ? 'record_payment'
            : 'evaluate_bids',
        title: ai.title,
        due_at: null,
        since: new Date(Date.now() - 14 * 3600 * 1000).toISOString(),
        href: ai.action_url,
      })),
      active_contracts: activeContracts.slice(0, 5),
      closing_soon_jobs: closingSoon,
    }

    const response: ApiResponse<RequesterDashboard> = {
      data,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // GET /vendor/dashboard
  http.get('*/vendor/dashboard', () => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const userId = db.currentUser.id
    const myBids = db.bids.filter((b) => b.vendor_id === userId)
    const myContracts = db.contracts.filter((c) => c.vendor_id === userId)
    const myContractIds = myContracts.map((c) => c.id)
    const myPayments = db.payments.filter((p) => myContractIds.includes(p.contract_id))

    const activeBids = myBids.filter((b) => b.status === 'valid')
    const winningBids = myBids.filter((b) => b.is_winner)
    const activeContracts = myContracts.filter((c) =>
      ['active', 'in_progress', 'awaiting_acceptance', 'revision_requested', 'awaiting_approval'].includes(
        c.status
      )
    )

    // Build Action Items
    const actionItems: DashboardActionItem[] = []

    // 1. Awaiting vendor approval
    myContracts
      .filter((c) => c.status === 'awaiting_approval' && !c.vendor_approved_at)
      .forEach((c) => {
        actionItems.push({
          id: `approve-v-${c.id}`,
          title: `Kontrak #${c.id} Perlu Persetujuan Anda`,
          description: `Pencari Jasa telah memilih Anda untuk "${c.job?.title || 'Pekerjaan'}". Setujui kontrak untuk memulai kerja sama.`,
          action_url: `/vendor/contracts/${c.id}`,
          action_label: 'Setujui Kontrak',
          type: 'approval',
          badge_tone: 'warning',
        })
      })

    // 2. Awaiting vendor confirmation of payment
    myPayments
      .filter((p) => p.status === 'awaiting_confirmation')
      .forEach((p) => {
        const c = myContracts.find((ct) => ct.id === p.contract_id)
        actionItems.push({
          id: `confirm-pay-${p.id}`,
          title: `Pencari Jasa Mencatat Pembayaran Rp${p.amount.toLocaleString('id-ID')}`,
          description: `Harap periksa mutasi rekening Anda dan konfirmasi atau tolak bukti transfer untuk "${c?.job?.title || 'Pekerjaan'}".`,
          action_url: `/vendor/contracts/${p.contract_id}`,
          action_label: 'Verifikasi Pembayaran',
          type: 'payment',
          badge_tone: 'brand',
        })
      })

    // 3. Revision requested by requester
    myContracts
      .filter((c) => c.status === 'revision_requested')
      .forEach((c) => {
        actionItems.push({
          id: `revision-v-${c.id}`,
          title: `Permintaan Perbaikan (Revisi) dari Pencari Jasa`,
          description: `Ada catatan perbaikan untuk kontrak "${c.job?.title || 'Pekerjaan'}". Lakukan revisi dan kirim ulang hasil pekerjaan.`,
          action_url: `/vendor/contracts/${c.id}`,
          action_label: 'Tinjau Revisi',
          type: 'revision',
          badge_tone: 'danger',
        })
      })

    // Leading bids preview
    const leadingBids = activeBids.slice(0, 5).map((b) => {
      const job = db.jobs.find((j) => j.id === b.job_id)
      const isLowest = job?.current_lowest_amount === b.amount
      return {
        bid_id: b.id,
        job_id: b.job_id,
        job_title: job?.title || 'Pekerjaan',
        my_amount: b.amount,
        current_lowest_amount: job?.current_lowest_amount || null,
        is_lowest: isLowest,
        ends_at: job?.ends_at || new Date().toISOString(),
      }
    })

    const data: VendorDashboard = {
      active_bids_count: activeBids.length,
      winning_bids_count: winningBids.length,
      active_contracts_count: activeContracts.length,
      action_needed_count: actionItems.length,
      action_items: actionItems,
      needs_action: actionItems.map((ai) => ({
        id: String(ai.id),
        kind:
          ai.type === 'approval'
            ? 'approve_contract'
            : ai.type === 'acceptance'
            ? 'accept_result'
            : ai.type === 'payment'
            ? 'record_payment'
            : 'evaluate_bids',
        title: ai.title,
        due_at: null,
        since: new Date(Date.now() - 14 * 3600 * 1000).toISOString(),
        href: ai.action_url,
      })),
      active_contracts: activeContracts.slice(0, 5),
      leading_bids: leadingBids,
    }

    const response: ApiResponse<VendorDashboard> = {
      data,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // GET /notifications/unread-summary
  http.get('*/notifications/unread-summary', () => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }
    const unread = db.notifications.filter(
      (n) => n.user_id === db.currentUser?.id && !n.read_at
    )
    const byMenu: Record<string, number> = {}
    for (const n of unread) {
      if (n.menu) {
        byMenu[n.menu] = (byMenu[n.menu] || 0) + 1
      }
    }
    return HttpResponse.json({
      data: { total: unread.length, by_menu: byMenu },
      meta: { timestamp: new Date().toISOString() },
    })
  }),

  // GET /notifications
  http.get('*/notifications', () => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const userId = db.currentUser.id
    const userNotifications = db.notifications
      .filter((n) => !n.user_id || n.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    const response: ApiResponse<AppNotification[]> = {
      data: userNotifications,
      meta: {
        timestamp: new Date().toISOString(),
        total: userNotifications.length,
      },
    }

    return HttpResponse.json(response)
  }),

  // POST /notifications/:id/read
  http.post('*/notifications/:id/read', ({ params }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const notifId = parseInt(params.id as string, 10)
    const notif = db.notifications.find((n) => n.id === notifId)

    if (notif) {
      notif.read_at = new Date().toISOString()
    }

    return HttpResponse.json({ data: notif })
  }),

  // POST /notifications/read-all
  http.post('*/notifications/read-all', () => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const userId = db.currentUser.id
    db.notifications.forEach((n) => {
      if (!n.user_id || n.user_id === userId) {
        n.read_at = new Date().toISOString()
      }
    })

    return HttpResponse.json({ message: 'Semua notifikasi ditandai dibaca.' })
  }),
]
