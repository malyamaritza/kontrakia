import React from 'react'
import { cn } from '@/lib/cn'
import { ModuleTile, type ModuleKey } from '@/components/shared/ModuleTile'

export interface PageHeaderProps {
  title: string
  description?: string
  backButton?: React.ReactNode
  action?: React.ReactNode
  badge?: React.ReactNode
  module?: ModuleKey
  className?: string
}

export function PageHeader({
  title,
  description,
  backButton,
  action,
  badge,
  module,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3 pb-6 border-b border-line mb-6', className)}>
      {backButton && <div className="self-start">{backButton}</div>}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          {module && <ModuleTile module={module} size="lg" className="mt-0.5 shrink-0" />}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-ink tracking-tight">
                {title}
              </h1>
              {badge && <div>{badge}</div>}
            </div>
            {description && <p className="text-sm text-ink-soft mt-1.5 max-w-2xl">{description}</p>}
          </div>
        </div>
        {action && <div className="shrink-0 flex items-center gap-3">{action}</div>}
      </div>
    </div>
  )
}
