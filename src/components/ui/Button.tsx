import React from 'react'
import { cn } from '@/lib/cn'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, disabled, children, ...props }, ref) => {
    const sizeClasses = {
      sm: 'h-9 px-4 text-xs font-medium',
      md: 'h-11 px-5 text-sm font-semibold',
      lg: 'h-[52px] px-6 text-base font-semibold',
    }[size]

    const variantClasses = {
      primary: 'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-700',
      secondary: 'bg-surface text-ink border border-line hover:bg-paper active:bg-paper',
      ghost: 'bg-transparent text-ink hover:bg-brand-50 active:bg-brand-100',
      danger: 'bg-danger-bg text-danger-fg hover:bg-red-200 active:bg-red-200 border border-transparent',
    }[variant]

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-colors cursor-pointer select-none',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          sizeClasses,
          variantClasses,
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin text-current" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
