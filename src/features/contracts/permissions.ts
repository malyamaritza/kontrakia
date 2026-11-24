import type { Contract, Payment, Role } from '@/types/api'

export interface ContractActions {
  canApprove: boolean
  canSubmitProgress: boolean
  canSubmitCompletion: boolean
  waitingForDp: boolean
  canAcceptOrRevise: boolean
}

export interface PaymentActions {
  canRecord: boolean
  canConfirm: boolean
  canReject: boolean
  canViewProof: boolean
}

/**
 * Matriks aksi kontrak terpusat sesuai docs/business-rules.md §6.2
 */
export function getContractActions(
  c: Contract,
  role: Role
): ContractActions {
  const isRequester = role === 'requester'
  const myApprovedAt = isRequester ? c.requester_approved_at : c.vendor_approved_at
  const dpOk =
    c.payment_scheme === 'full_after_completion' ||
    (c.payments_summary?.confirmed_total ?? 0) >= (c.dp_amount ?? 0)

  return {
    canApprove: c.status === 'awaiting_approval' && !myApprovedAt,
    // vendor
    canSubmitProgress:
      role === 'vendor' && ['active', 'in_progress', 'revision_requested'].includes(c.status) && dpOk,
    canSubmitCompletion:
      role === 'vendor' && ['active', 'in_progress', 'revision_requested'].includes(c.status) && dpOk,
    waitingForDp: role === 'vendor' && c.status === 'active' && !dpOk,
    // requester
    canAcceptOrRevise: role === 'requester' && c.status === 'awaiting_acceptance',
  }
}

/**
 * Matriks aksi pembayaran terpusat sesuai docs/business-rules.md §6.3
 */
export function getPaymentActions(p: Payment, role: Role): PaymentActions {
  return {
    canRecord: role === 'requester' && ['awaiting_payment', 'rejected'].includes(p.status),
    canConfirm: role === 'vendor' && p.status === 'awaiting_confirmation',
    canReject: role === 'vendor' && p.status === 'awaiting_confirmation',
    canViewProof: !!p.proof_url,
  }
}
