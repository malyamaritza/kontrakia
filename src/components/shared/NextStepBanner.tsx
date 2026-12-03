import { Button } from '@/components/ui/Button';
import { CheckCircle2, Clock } from 'lucide-react';

interface NextStepBannerProps {
  isMyTurn: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function NextStepBanner({
  isMyTurn,
  message,
  actionLabel,
  onAction,
}: NextStepBannerProps) {
  if (isMyTurn) {
    return (
      <div className="rounded-card bg-accent px-5 py-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </div>
        {actionLabel && onAction && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onAction}
            className="bg-white text-ink hover:bg-paper shrink-0 border-transparent"
          >
            {actionLabel}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-surface px-4 py-3.5 text-ink-soft text-xs flex items-center gap-2.5">
      <Clock className="w-4 h-4 shrink-0 text-ink-soft" />
      <span>{message}</span>
    </div>
  );
}
