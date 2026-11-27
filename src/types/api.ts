// Enums [DOC]
export type Role = 'requester' | 'vendor'
export type EntityType = 'individual' | 'business'
export type JobStatus =
  | 'draft'
  | 'open'
  | 'closed'
  | 'evaluating'
  | 'awarded'
  | 'contracted'
  | 'no_award'
  | 'cancelled'
export type BidStatus = 'valid' | 'superseded' | 'rejected'
export type ContractStatus =
  | 'awaiting_approval'
  | 'active'
  | 'in_progress'
  | 'awaiting_acceptance'
  | 'revision_requested'
  | 'completed'
  | 'closed'
  | 'cancelled'
export type PaymentScheme = 'full_after_completion' | 'dp_percentage'
export type PaymentStage = 'full' | 'dp' | 'final'
export type PaymentStatus =
  | 'not_due'
  | 'awaiting_payment'
  | 'awaiting_confirmation'
  | 'confirmed'
  | 'rejected'
export type WorkUpdateType = 'progress' | 'completion' | 'revision_request' | 'revision_response'

// Envelope [DOC + USULAN pagination]
export interface ApiMeta {
  timestamp: string // [DOC] waktu server, ISO-8601
  current_page?: number
  last_page?: number
  per_page?: number
  total?: number
}

export interface ApiResponse<T> {
  data: T
  meta?: ApiMeta
}

export interface ApiError {
  message: string
  error_code?: string
  errors?: Record<string, string[]>
}

// Akun & profil
export interface Profile {
  entity_type: EntityType
  display_name: string
  phone: string
  address: string | null
  description: string | null
  profile_photo_url?: string | null
}

export interface Me {
  id: number
  name: string
  email: string
  role: Role
  account_status: string
  email_verified_at: string | null
  profile: Profile
}

export interface PublicParty {
  display_name: string
  entity_type: EntityType
  description?: string | null
  location?: string | null
}

export interface ContractParty extends PublicParty {
  id: number
  phone: string
}

export interface Bidder {
  rank: number
  vendor: PublicParty
  amount: number
  submitted_at: string
  is_me: boolean
  is_winner?: boolean
}

export interface Category {
  id: number
  name: string
  description: string | null
  is_active: boolean
  open_jobs_count?: number
  lowest_current_amount?: number | null
}

// Pekerjaan
export interface Job {
  id: number
  requester_id: number
  category_id: number
  category?: Pick<Category, 'id' | 'name'>
  title: string
  description: string
  scope_of_work: string
  quantity: number | null
  location: string
  deadline: string
  budget_max: number | null
  price_floor: number | null
  payment_scheme: PaymentScheme
  status: JobStatus
  ends_at: string
  reference_file_url: string | null
  cancellation_reason: string | null
  created_at: string
  bids_count?: number
  current_lowest_amount?: number | null
  requester?: PublicParty
}

// Bid
export interface Bid {
  id: number
  job_id: number
  vendor_id: number
  amount: number
  message: string | null
  status: BidStatus
  submitted_at: string
  vendor?: PublicParty
  job?: Pick<Job, 'id' | 'title' | 'status' | 'ends_at' | 'current_lowest_amount'>
  is_winner?: boolean
}

// Kontrak
export interface ScopeSnapshot {
  title: string
  category: string
  description: string
  scope_of_work: string
  quantity: number | null
  location: string
}

export interface Contract {
  id: number
  job_id: number
  requester_id: number
  vendor_id: number
  selected_bid_id: number
  total_price: number
  payment_scheme: PaymentScheme
  dp_percent?: number | null
  dp_amount: number | null
  final_amount: number
  start_date?: string | null
  deadline: string
  scope_snapshot?: ScopeSnapshot
  status: ContractStatus
  requester_approved_at: string | null
  vendor_approved_at: string | null
  cancellation_reason?: string | null
  cancel_reason?: string | null
  created_at: string
  updated_at?: string
  job?: Pick<Job, 'id' | 'title' | 'location' | 'status'>
  requester?: ContractParty
  vendor?: ContractParty
  work_updates?: WorkUpdate[]
  payments_summary?: {
    confirmed_total: number
    outstanding: number
    next_payment_stage: PaymentStage | null
  }
}

export interface AwardBody {
  bid_id: number
  payment_scheme: PaymentScheme
  dp_percent?: number
  skip_reason?: string
}

// Pembaruan kerja
export interface WorkUpdate {
  id: number
  contract_id: number
  created_by?: { id: number; display_name: string; role: Role }
  user_id?: number
  user?: Pick<Me, 'id' | 'name' | 'role'>
  description: string
  message?: string
  attachment_url: string | null
  update_type: WorkUpdateType
  created_at: string
}

// Pembayaran
export interface Payment {
  id: number
  contract_id: number
  stage: PaymentStage
  amount: number
  method: string | null
  transaction_reference: string | null
  paid_at: string | null
  proof_url: string | null
  status: PaymentStatus
  rejection_reason?: string | null
  reject_reason?: string | null
  confirmed_at: string | null
  created_at: string
  updated_at?: string
  contract?: Pick<Contract, 'id' | 'job_id' | 'total_price' | 'status' | 'job' | 'requester' | 'vendor' | 'payments_summary'>
}

// Dashboard
export interface DashboardActionItem {
  id: string | number
  title: string
  description: string
  action_url: string
  action_label: string
  type: 'approval' | 'acceptance' | 'payment' | 'revision' | 'auction'
  badge_tone: 'warning' | 'danger' | 'info' | 'brand'
}

export interface RequesterDashboard {
  active_jobs_count: number
  awaiting_evaluation_count: number
  active_contracts_count: number
  action_needed_count: number
  action_items?: DashboardActionItem[]
  needs_action?: import('@/lib/priority').ActionItem[]
  active_contracts?: Contract[]
  closing_soon_jobs?: Job[]
}

export interface VendorDashboard {
  active_bids_count: number
  winning_bids_count: number
  active_contracts_count: number
  action_needed_count: number
  action_items?: DashboardActionItem[]
  needs_action?: import('@/lib/priority').ActionItem[]
  active_contracts?: Contract[]
  leading_bids?: {
    bid_id: number
    job_id: number
    job_title: string
    my_amount: number
    current_lowest_amount: number | null
    is_lowest: boolean
    ends_at: string
  }[]
}

export type MenuKey = 'jobs' | 'bids' | 'contracts' | 'payments'

export interface UnreadSummary {
  total: number
  by_menu: Partial<Record<MenuKey, number>>
}

export interface AppNotification {
  id: number | string
  user_id?: number
  title: string
  body: string
  action_url?: string
  menu?: MenuKey | null
  read_at: string | null
  created_at: string
}
