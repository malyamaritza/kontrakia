import React, { useState } from 'react'
import { cn } from '@/lib/cn'
import { ChevronDown } from 'lucide-react'

export interface AccordionItem {
  id: string
  question: string
  answer: React.ReactNode
}

export interface AccordionProps {
  items: AccordionItem[]
  className?: string
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({})

  const toggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <div className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map((item) => {
        const isOpen = !!openIds[item.id]
        return (
          <div key={item.id} className="py-4">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-4 text-left font-display font-semibold text-ink text-base hover:text-brand-600 transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={cn('w-5 h-5 shrink-0 transition-transform duration-200 text-ink-soft', {
                  'rotate-180': isOpen,
                })}
              />
            </button>
            {isOpen && (
              <div className="pt-3 text-sm text-ink-soft leading-relaxed max-w-prose">
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
