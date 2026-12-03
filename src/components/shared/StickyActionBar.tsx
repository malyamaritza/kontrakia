import React from 'react';
import { cn } from '@/lib/cn';

export interface StickyActionBarProps {
  label?: string;
  sublabel?: string;
  action: React.ReactNode;
  bottomClassName?: string;
  className?: string;
}

export function StickyActionBar({
  label,
  sublabel,
  action,
  bottomClassName = 'bottom-16',
  className,
}: StickyActionBarProps) {
  return (
    <div
      className={cn(
        'fixed inset-x-0 z-30 border-t border-line bg-surface/95 backdrop-blur-xs px-4 py-3 lg:hidden print:hidden',
        bottomClassName,
        className,
      )}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
        {(label || sublabel) && (
          <div className="min-w-0">
            {label && <p className="text-xs font-semibold text-ink truncate">{label}</p>}
            {sublabel && <p className="text-[11px] text-ink-soft truncate">{sublabel}</p>}
          </div>
        )}
        <div className="shrink-0 ml-auto">{action}</div>
      </div>
    </div>
  );
}

