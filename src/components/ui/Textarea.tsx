import React from 'react'
import { cn } from '@/lib/cn'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  isError?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, isError, rows = 3, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          'flex w-full rounded-field border border-line bg-surface p-3 text-sm text-ink placeholder:text-ink-soft/60',
          'transition-colors focus-visible:outline-none focus-visible:border-brand-600 focus-visible:ring-2 focus-visible:ring-brand-100',
          'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-bg/40',
          isError && 'border-danger-fg focus-visible:border-danger-fg focus-visible:ring-red-100',
          className
        )}
        {...props}
      />
    )
  }
)

Textarea.displayName = 'Textarea'
