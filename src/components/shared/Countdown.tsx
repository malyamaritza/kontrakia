import { useCountdown } from '@/hooks/useCountdown'
import { Badge, type BadgeTone } from '@/components/ui/Badge'
import { Clock } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface CountdownProps {
  endsAt: string | null | undefined
  expiredLabel?: string
  prefix?: string
  size?: 'sm' | 'lg'
  className?: string
}

export function Countdown({
  endsAt,
  expiredLabel,
  prefix,
  size = 'sm',
  className,
}: CountdownProps) {
  const { formatted, tone } = useCountdown(endsAt, expiredLabel)

  const badgeTone: BadgeTone =
    tone === 'danger' ? 'danger' : tone === 'warning' ? 'warning' : tone === 'brand' ? 'brand' : 'neutral'

  return (
    <Badge
      tone={badgeTone}
      className={cn(
        'gap-1.5 font-mono tabular-nums',
        size === 'lg' && 'px-3 py-1.5 text-sm font-bold tracking-tight',
        className
      )}
    >
      <Clock className={cn('shrink-0', size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5')} />
      <span>{prefix ? `${prefix} ${formatted}` : formatted}</span>
    </Badge>
  )
}
