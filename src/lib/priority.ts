import {
  URGENCY_THRESHOLDS_MS,
  URGENCY_ORDER,
  IMPORTANCE_ORDER,
  type Urgency,
  type Importance,
} from '@/config/priority'

export type ActionKind =
  | 'approve_contract'
  | 'evaluate_bids'
  | 'accept_result'
  | 'confirm_payment'
  | 'record_payment'
  | 'send_result'
  | 'fix_revision'
  | 'auction_closing'
  | 'outbid'

export interface ActionItem {
  id: string
  kind: ActionKind
  title: string
  counterpart_name?: string | null
  due_at: string | null
  since: string | null
  href: string
}

export function getImportance(kind: ActionKind): Importance {
  switch (kind) {
    case 'record_payment':
    case 'confirm_payment':
      return 'money'
    case 'evaluate_bids':
    case 'approve_contract':
    case 'accept_result':
    case 'outbid':
      return 'commitment'
    case 'send_result':
    case 'fix_revision':
      return 'progress'
    case 'auction_closing':
    default:
      return 'info'
  }
}

export function getUrgency(item: ActionItem, now: number): Urgency {
  let result: Urgency = 'calm'

  if (item.due_at) {
    const dueMs = Date.parse(item.due_at) - now
    if (dueMs < URGENCY_THRESHOLDS_MS.CRITICAL_DUE_MS) {
      result = 'critical'
    } else if (dueMs < URGENCY_THRESHOLDS_MS.TODAY_DUE_MS) {
      result = 'today'
    } else if (dueMs <= URGENCY_THRESHOLDS_MS.SOON_DUE_MS) {
      result = 'soon'
    }
  } else if (item.since) {
    const ageMs = now - Date.parse(item.since)
    if (ageMs >= URGENCY_THRESHOLDS_MS.CRITICAL_AGE_MS) {
      result = 'critical'
    } else if (ageMs >= URGENCY_THRESHOLDS_MS.TODAY_AGE_MS) {
      result = 'today'
    } else {
      result = 'soon'
    }
  }

  if (item.kind === 'fix_revision' && URGENCY_ORDER[result] > URGENCY_ORDER.today) {
    return 'today'
  }

  return result
}

export function sortActionItems(items: ActionItem[], now: number): ActionItem[] {
  return [...items].sort((a, b) => {
    const urgDiff = URGENCY_ORDER[getUrgency(a, now)] - URGENCY_ORDER[getUrgency(b, now)]
    if (urgDiff !== 0) return urgDiff
    return IMPORTANCE_ORDER[getImportance(a.kind)] - IMPORTANCE_ORDER[getImportance(b.kind)]
  })
}

export function formatActionTime(item: ActionItem, now: number): string {
  if (item.due_at) {
    const diffMs = Date.parse(item.due_at) - now
    if (diffMs <= 0) return 'Sudah melewati tenggat'
    const mins = Math.floor(diffMs / 60_000)
    if (mins < 60) return `Tutup dalam ${mins} menit`
    const hours = Math.floor(mins / 60)
    if (hours < 24) return `Sisa ${hours} jam`
    const days = Math.floor(hours / 24)
    return `Sisa ${days} hari`
  }

  if (item.since) {
    const ageMs = Math.max(0, now - Date.parse(item.since))
    const hours = Math.floor(ageMs / 3_600_000)
    if (hours < 1) return 'Baru saja'
    if (hours < 24) return `Menunggu ${hours} jam`
    const days = Math.floor(hours / 24)
    return `Menunggu ${days} hari`
  }

  return ''
}
