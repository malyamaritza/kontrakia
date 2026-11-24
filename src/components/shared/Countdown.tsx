import { useCountdown } from '@/hooks/useCountdown'
import { Badge, type BadgeTone } from '@/components/ui/Badge'
import { Clock } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface CountdownProps {
  endsAt: string | null | undefined
  className?: string
}

export function Countdown({ endsAt, className }: CountdownProps) {
  const { formatted, tone } = useCountdown(endsAt)

  const badgeTone: BadgeTone =
    tone === 'danger' ? 'danger' : tone === 'warning' ? 'warning' : tone === 'brand' ? 'brand' : 'neutral'

  return (
    <Badge tone={badgeTone} className={cn('gap-1.5 font-mono tabular-nums', className)}>
      <Clock className="w-3.5 h-3.5 shrink-0" />
      <span>{formatted}</span>
    </Badge>
  )
}
