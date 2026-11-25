import { describe, it, expect } from 'vitest'
import { getContractActions, getPaymentActions } from './permissions'
import type { Contract, Payment } from '@/types/api'

const baseContract: Contract = {
  id: 1,
  job_id: 101,
  requester_id: 1,
  vendor_id: 4,
  selected_bid_id: 201,
  total_price: 1000000,
  payment_scheme: 'dp_percentage',
  dp_percent: 50,
  dp_amount: 500000,
  final_amount: 500000,
  deadline: '2026-12-30',
  status: 'awaiting_approval',
  requester_approved_at: '2026-12-01T00:00:00Z',
  vendor_approved_at: null,
  created_at: '2026-12-01T00:00:00Z',
  payments_summary: {
    confirmed_total: 0,
    outstanding: 1000000,
    next_payment_stage: 'dp',
  },
}

describe('getContractActions', () => {
  it('allows vendor to approve when awaiting_approval and vendor has not approved', () => {
    const actions = getContractActions(baseContract, 'vendor')
    expect(actions.canApprove).toBe(true)
  })

  it('does not allow requester to approve again if already approved', () => {
    const actions = getContractActions(baseContract, 'requester')
    expect(actions.canApprove).toBe(false)
  })

  it('marks waitingForDp for vendor if scheme is dp_percentage and dp is not yet confirmed', () => {
    const activeContract: Contract = {
      ...baseContract,
      status: 'active',
      vendor_approved_at: '2026-12-01T01:00:00Z',
      payments_summary: {
        confirmed_total: 0,
        outstanding: 1000000,
        next_payment_stage: 'dp',
      },
    }
    const actions = getContractActions(activeContract, 'vendor')
    expect(actions.waitingForDp).toBe(true)
    expect(actions.canSubmitProgress).toBe(false)
  })

  it('allows vendor progress submission once dp is confirmed in dp_percentage', () => {
    const dpConfirmedContract: Contract = {
      ...baseContract,
      status: 'active',
      payments_summary: {
        confirmed_total: 500000,
        outstanding: 500000,
        next_payment_stage: 'final',
      },
    }
    const actions = getContractActions(dpConfirmedContract, 'vendor')
    expect(actions.waitingForDp).toBe(false)
    expect(actions.canSubmitProgress).toBe(true)
    expect(actions.canSubmitCompletion).toBe(true)
  })

  it('allows requester to accept or revise when status is awaiting_acceptance', () => {
    const awaitingAcceptanceContract: Contract = {
      ...baseContract,
      status: 'awaiting_acceptance',
    }
    const actions = getContractActions(awaitingAcceptanceContract, 'requester')
    expect(actions.canAcceptOrRevise).toBe(true)
  })
})

describe('getPaymentActions', () => {
  const basePayment: Payment = {
    id: 1,
    contract_id: 1,
    stage: 'dp',
    amount: 500000,
    method: 'bank_transfer',
    transaction_reference: 'TRX-123',
    paid_at: '2026-12-01',
    proof_url: 'https://placehold.co/100',
    status: 'awaiting_payment',
    rejection_reason: null,
    confirmed_at: null,
    created_at: '2026-12-01T00:00:00Z',
  }

  it('allows requester to record payment when awaiting_payment', () => {
    const actions = getPaymentActions(basePayment, 'requester')
    expect(actions.canRecord).toBe(true)
    expect(actions.canConfirm).toBe(false)
  })

  it('allows vendor to confirm or reject when awaiting_confirmation', () => {
    const actions = getPaymentActions({ ...basePayment, status: 'awaiting_confirmation' }, 'vendor')
    expect(actions.canConfirm).toBe(true)
    expect(actions.canReject).toBe(true)
  })
})
