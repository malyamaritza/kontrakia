import React from 'react';
import { Link } from 'react-router-dom';
import { ModuleTile, type ModuleKey } from '@/components/shared/ModuleTile';
import { cn } from '@/lib/cn';

export interface SectionHeaderProps {
  module: ModuleKey;
  title: string;
  description?: string;
  viewAllTo?: string;
  viewAllLabel?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  module,
  title,
  description,
  viewAllTo,
  viewAllLabel = 'Lihat semua',
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-3', className)}>
      <div className="flex items-start gap-3 min-w-0">
        <ModuleTile module={module} size="md" className="mt-0.5 shrink-0" />
        <div className="min-w-0">
          <h2 className="font-sans text-lg font-semibold text-ink leading-snug">{title}</h2>
          {description && (
            <p className="text-xs text-ink-soft mt-0.5">{description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {action}
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="text-xs font-semibold text-accent-fg hover:underline"
          >
            {viewAllLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
