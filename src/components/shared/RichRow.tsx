import React from 'react';
import { Link } from 'react-router-dom';
import { ModuleTile, type ModuleKey } from '@/components/shared/ModuleTile';
import { cn } from '@/lib/cn';

export interface RichRowProps {
  module: ModuleKey;
  title: React.ReactNode;
  href?: string;
  meta?: React.ReactNode;
  status?: React.ReactNode;
  urgency?: React.ReactNode;
  extra?: React.ReactNode;
  action?: React.ReactNode;
  emphasize?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function RichRow({
  module,
  title,
  href,
  meta,
  status,
  urgency,
  extra,
  action,
  emphasize = false,
  className,
  children,
}: RichRowProps) {
  return (
    <div
      className={cn(
        'rounded-card bg-surface p-4 sm:px-5 sm:py-4 transition-colors',
        emphasize ? 'border border-ink/40' : 'border border-line hover:border-line-strong',
        className,
      )}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 min-h-[48px]">
        {/* Left: ModuleTile + Title + Meta */}
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <ModuleTile module={module} size="sm" className="mt-0.5 shrink-0" />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              {href ? (
                <Link
                  to={href}
                  className="font-sans text-sm sm:text-base font-semibold text-ink hover:text-accent-fg transition-colors truncate"
                >
                  {title}
                </Link>
              ) : (
                <span className="font-sans text-sm sm:text-base font-semibold text-ink truncate">
                  {title}
                </span>
              )}
              {extra}
            </div>
            {meta && <div className="text-xs text-ink-soft leading-relaxed">{meta}</div>}
          </div>
        </div>

        {/* Right: Status + Urgency + Action */}
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between md:justify-end gap-2.5 sm:gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-line/70">
          <div className="flex flex-wrap items-center gap-2">
            {status}
            {urgency}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>

      {children && <div className="mt-3 pt-3 border-t border-line">{children}</div>}
    </div>
  );
}
