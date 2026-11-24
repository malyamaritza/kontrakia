import React from 'react'
import { cn } from '@/lib/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isError?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, isError, type = 'text', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          'flex h-11 w-full rounded-field border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60',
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

Input.displayName = 'Input'
