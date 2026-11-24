import React from 'react'
import { cn } from '@/lib/cn'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  isError?: boolean
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, isError, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          'flex h-11 w-full rounded-field border border-line bg-surface px-3 py-2 text-sm text-ink',
          'transition-colors focus-visible:outline-none focus-visible:border-brand-600 focus-visible:ring-2 focus-visible:ring-brand-100',
          'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-bg/40 cursor-pointer',
          isError && 'border-danger-fg focus-visible:border-danger-fg focus-visible:ring-red-100',
          className
        )}
        {...props}
      >
        {children}
      </select>
    )
  }
)

Select.displayName = 'Select'
