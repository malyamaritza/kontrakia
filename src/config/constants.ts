export const APP_NAME = 'TawarKerja'
export const MAX_FILE_MB = 5
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/jpg',
] as const

export const POLL_INTERVAL_MS = 10000

export const JOB_STATUS_LABEL: Record<string, string> = {
  draft: 'Draft',
  open: 'Lelang dibuka',
  closed: 'Lelang ditutup',
  evaluating: 'Sedang dievaluasi',
  awarded: 'Vendor dipilih',
  contracted: 'Berkontrak',
  no_award: 'Tanpa pemenang',
  cancelled: 'Dibatalkan',
}

export const BID_STATUS_LABEL: Record<string, string> = {
  valid: 'Valid',
  superseded: 'Digantikan',
  rejected: 'Ditolak',
}

export const CONTRACT_STATUS_LABEL: Record<string, string> = {
  awaiting_approval: 'Menunggu persetujuan',
  active: 'Aktif',
  in_progress: 'Sedang dikerjakan',
  awaiting_acceptance: 'Menunggu penerimaan',
  revision_requested: 'Perlu perbaikan',
  completed: 'Hasil diterima',
  closed: 'Selesai',
  cancelled: 'Dibatalkan',
}

export const PAYMENT_STATUS_LABEL: Record<string, string> = {
  not_due: 'Belum jatuh tempo',
  awaiting_payment: 'Menunggu pembayaran',
  awaiting_confirmation: 'Menunggu konfirmasi vendor',
  confirmed: 'Terkonfirmasi',
  rejected: 'Ditolak',
}

export const PAYMENT_STAGE_LABEL: Record<string, string> = {
  full: 'Pelunasan 100%',
  dp: 'Uang Muka (DP)',
  final: 'Pelunasan',
}

export const PAYMENT_SCHEME_LABEL: Record<string, string> = {
  full_after_completion: 'Pelunasan 100% setelah selesai',
  dp_percentage: 'Uang Muka (DP) + Pelunasan',
}

export const MIN_DP_PERCENT = 10
export const MAX_DP_PERCENT = 90
export const DEFAULT_DP_PERCENT = 50
