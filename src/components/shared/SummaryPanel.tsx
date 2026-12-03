import React from 'react';
import { cn } from '@/lib/cn';

export interface SummaryItem {
  label: string;
  value: React.ReactNode;
}

export interface SummaryPanelProps {
  heading: string;
  amount?: React.ReactNode;
  amountSubtext?: string;
  badge?: React.ReactNode;
  items: SummaryItem[];
  primaryAction?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function SummaryPanel({
  heading,
  amount,
  amountSubtext,
  badge,
  items,
  primaryAction,
  secondaryAction,
  footer,
  className,
}: SummaryPanelProps) {
  return (
    <aside
      aria-label="Ringkasan"
      className={cn(
        'rounded-card border border-line bg-surface p-5 space-y-5 lg:sticky lg:top-24',
        className,
      )}
    >
      <div className="space-y-1.5 border-b border-line pb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink-soft">{heading}</span>
          {badge}
        </div>
        {amount && (
          <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-ink">
            {amount}
          </div>
        )}
        {amountSubtext && <p className="text-xs text-ink-soft">{amountSubtext}</p>}
      </div>

      <dl className="space-y-3 text-xs">
        {items.map((item) => (
          <div key={item.label} className="flex items-start justify-between gap-3">
            <dt className="text-ink-soft shrink-0">{item.label}</dt>
            <dd className="font-semibold text-ink text-right">{item.value}</dd>
          </div>
        ))}
      </dl>

      {(primaryAction || secondaryAction) && (
        <div className="pt-3 border-t border-line space-y-2.5 print:hidden">
          {primaryAction}
          {secondaryAction}
        </div>
      )}

      {footer && <div className="pt-2 border-t border-line text-xs text-ink-soft">{footer}</div>}
    </aside>
  );
}

