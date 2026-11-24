import React from 'react'
import { cn } from '@/lib/cn'

export interface Column<T> {
  key: string
  header: string
  render: (item: T) => React.ReactNode
  className?: string
}

export interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (item: T) => string | number
  className?: string
  emptyMessage?: string
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  className,
  emptyMessage = 'Tidak ada data',
}: TableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="border border-line rounded-field p-8 text-center text-sm text-ink-soft bg-surface">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Desktop view */}
      <div className="hidden md:block overflow-x-auto border border-line rounded-field bg-surface">
        <table className="w-full border-collapse text-left text-sm text-ink">
          <thead className="bg-paper border-b border-line">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn('px-4 py-3 font-semibold text-ink text-sm', col.className)}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data.map((item) => (
              <tr key={keyExtractor(item)} className="hover:bg-paper/40 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-4 py-3 align-middle', col.className)}>
                    {col.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card stack view (<768px) */}
      <div className="md:hidden flex flex-col gap-3">
        {data.map((item) => (
          <div
            key={keyExtractor(item)}
            className="border border-line rounded-field p-4 bg-surface space-y-2.5 shadow-xs"
          >
            {columns.map((col) => (
              <div key={col.key} className="flex justify-between items-start gap-2 text-sm">
                <span className="text-xs font-semibold text-ink-soft shrink-0">{col.header}</span>
                <div className="text-right">{col.render(item)}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
