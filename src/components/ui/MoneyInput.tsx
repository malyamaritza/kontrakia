import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/cn'

export interface MoneyInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value?: number | null
  onChange?: (val: number | null) => void
  isError?: boolean
}

export const MoneyInput = React.forwardRef<HTMLInputElement, MoneyInputProps>(
  ({ className, value, onChange, isError, disabled, placeholder = '0', ...props }, ref) => {
    const [displayVal, setDisplayVal] = useState<string>('')

    useEffect(() => {
      if (value !== undefined && value !== null) {
        setDisplayVal(value.toLocaleString('id-ID'))
      } else {
        setDisplayVal('')
      }
    }, [value])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, '')
      if (!raw) {
        setDisplayVal('')
        onChange?.(null)
        return
      }
      const num = parseInt(raw, 10)
      setDisplayVal(num.toLocaleString('id-ID'))
      onChange?.(num)
    }

    return (
      <div className="relative flex items-center w-full">
        <span className="absolute left-3 text-sm font-medium text-ink-soft select-none pointer-events-none">
          Rp
        </span>
        <input
          ref={ref}
          type="text"
          inputMode="numeric"
          value={displayVal}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          className={cn(
            'flex h-11 w-full rounded-field border border-line bg-surface pl-10 pr-3 py-2 text-sm text-ink font-mono tabular-nums placeholder:text-ink-soft/60',
            'transition-colors focus-visible:outline-none focus-visible:border-brand-600 focus-visible:ring-2 focus-visible:ring-brand-100',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-bg/40',
            isError && 'border-danger-fg focus-visible:border-danger-fg focus-visible:ring-red-100',
            className
          )}
          {...props}
        />
      </div>
    )
  }
)

MoneyInput.displayName = 'MoneyInput'
