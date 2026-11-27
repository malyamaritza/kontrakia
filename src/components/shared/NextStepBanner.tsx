import { Button } from '@/components/ui/Button'
import { ArrowRight, Clock } from 'lucide-react'

interface NextStepBannerProps {
  isMyTurn: boolean
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function NextStepBanner({
  isMyTurn,
  message,
  actionLabel,
  onAction,
}: NextStepBannerProps) {
  if (isMyTurn) {
    return (
      <div className="p-4 rounded-card bg-accent text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5 text-sm font-semibold">
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </div>
        {actionLabel && onAction && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onAction}
            className="bg-white text-ink hover:bg-paper shrink-0"
          >
            {actionLabel}
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="p-3.5 rounded-card bg-paper-sunken border border-line text-ink-soft text-xs flex items-center gap-2">
      <Clock className="w-4 h-4 shrink-0" />
      <span>{message}</span>
    </div>
  )
}
