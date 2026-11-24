import { Badge, type BadgeTone } from '@/components/ui/Badge'
import {
  JOB_STATUS_LABEL,
  BID_STATUS_LABEL,
  CONTRACT_STATUS_LABEL,
  PAYMENT_STATUS_LABEL,
} from '@/config/constants'

export type StatusDomain = 'job' | 'bid' | 'contract' | 'payment'

export interface StatusBadgeProps {
  status: string
  domain?: StatusDomain
  className?: string
}

export function StatusBadge({ status, domain = 'job', className }: StatusBadgeProps) {
  let label = status
  let tone: BadgeTone = 'neutral'

  if (domain === 'job') {
    label = JOB_STATUS_LABEL[status] || status
    const toneMap: Record<string, BadgeTone> = {
      draft: 'neutral',
      open: 'brand',
      closed: 'warning',
      evaluating: 'warning',
      awarded: 'info',
      contracted: 'success',
      no_award: 'neutral',
      cancelled: 'danger',
    }
    tone = toneMap[status] || 'neutral'
  } else if (domain === 'bid') {
    label = BID_STATUS_LABEL[status] || status
    const toneMap: Record<string, BadgeTone> = {
      valid: 'brand',
      superseded: 'neutral',
      rejected: 'danger',
    }
    tone = toneMap[status] || 'neutral'
  } else if (domain === 'contract') {
    label = CONTRACT_STATUS_LABEL[status] || status
    const toneMap: Record<string, BadgeTone> = {
      awaiting_approval: 'warning',
      active: 'brand',
      in_progress: 'info',
      awaiting_acceptance: 'warning',
      revision_requested: 'danger',
      completed: 'success',
      closed: 'success',
      cancelled: 'neutral',
    }
    tone = toneMap[status] || 'neutral'
  } else if (domain === 'payment') {
    label = PAYMENT_STATUS_LABEL[status] || status
    const toneMap: Record<string, BadgeTone> = {
      not_due: 'neutral',
      awaiting_payment: 'warning',
      awaiting_confirmation: 'info',
      confirmed: 'success',
      rejected: 'danger',
    }
    tone = toneMap[status] || 'neutral'
  }

  return (
    <Badge tone={tone} withDot className={className}>
      {label}
    </Badge>
  )
}
