import { URGENCY_LABEL, type Urgency } from '@/config/priority';
import { AlarmClock, Clock, Calendar } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface UrgencyChipProps {
  urgency: Urgency;
  timeLabel?: string;
  className?: string;
}

export function UrgencyChip({ urgency, timeLabel, className }: UrgencyChipProps) {
  if (urgency === 'calm') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft',
          className,
        )}
      >
        <span>{URGENCY_LABEL.calm}</span>
        {timeLabel && <span className="text-ink-soft/80">· {timeLabel}</span>}
      </span>
    );
  }

  const styleMap: Record<Exclude<Urgency, 'calm'>, string> = {
    soon: 'border border-ink text-ink bg-transparent',
    today: 'bg-urgency-today-bg text-urgency-today-fg',
    critical: 'bg-urgency-critical-bg text-urgency-critical-fg',
  };

  const Icon =
    urgency === 'critical'
      ? AlarmClock
      : urgency === 'today'
        ? Clock
        : Calendar;

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
          styleMap[urgency],
        )}
      >
        <Icon className="h-3 w-3 shrink-0" />
        <span>{URGENCY_LABEL[urgency]}</span>
        {urgency === 'critical' && (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-white animate-pulse motion-reduce:animate-none"
          />
        )}
      </span>
      {timeLabel && (
        <span className="text-xs font-medium text-ink-soft whitespace-nowrap">
          {timeLabel}
        </span>
      )}
    </span>
  );
}
