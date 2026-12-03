import { cn } from '@/lib/cn'

export interface TabItem {
  id: string
  label: string
  count?: number
}

export interface TabsProps {
  items: TabItem[]
  activeId: string
  onChange: (id: string) => void
  className?: string
}

export function Tabs({ items, activeId, onChange, className }: TabsProps) {
  return (
    <div className={cn('flex border-b border-line overflow-x-auto no-scrollbar gap-6', className)}>
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              'flex items-center gap-2 pb-3 pt-1 text-sm font-medium whitespace-nowrap transition-colors relative cursor-pointer',
              isActive ? 'text-ink font-semibold' : 'text-ink-soft hover:text-ink'
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs tabular-nums',
                  isActive ? 'bg-accent-soft text-accent-fg font-semibold' : 'bg-neutral-bg text-ink-soft'
                )}
              >
                {item.count}
              </span>
            )}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
            )}
          </button>
        )
      })}
    </div>
  )
}
