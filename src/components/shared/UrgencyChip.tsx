import { Badge } from '@/components/ui/Badge'
import { URGENCY_LABEL, type Urgency } from '@/config/priority'
import { AlarmClock, Clock, Calendar } from 'lucide-react'

interface UrgencyChipProps {
  urgency: Urgency
  className?: string
}

export function UrgencyChip({ urgency, className = '' }: UrgencyChipProps) {
  const tone =
    urgency === 'critical'
      ? 'danger'
      : urgency === 'today'
      ? 'warning'
      : urgency === 'soon'
      ? 'info'
      : 'neutral'

  const Icon =
    urgency === 'critical'
      ? AlarmClock
      : urgency === 'today'
      ? Clock
      : urgency === 'soon'
      ? Calendar
      : null

  return (
    <Badge tone={tone} className={`inline-flex items-center gap-1 ${className}`}>
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{URGENCY_LABEL[urgency]}</span>
    </Badge>
  )
}
