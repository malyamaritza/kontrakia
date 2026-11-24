import { cn } from '@/lib/cn'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export interface PaginationProps {
  currentPage: number
  lastPage: number
  onPageChange: (page: number) => void
  className?: string
}

export function Pagination({
  currentPage,
  lastPage,
  onPageChange,
  className,
}: PaginationProps) {
  if (lastPage <= 1) return null

  return (
    <div className={cn('flex items-center justify-between gap-4 py-3', className)}>
      <Button
        variant="secondary"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="flex items-center gap-1"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Sebelumnya</span>
      </Button>

      <span className="text-sm text-ink-soft">
        Halaman <span className="font-semibold text-ink">{currentPage}</span> dari{' '}
        <span className="font-semibold text-ink">{lastPage}</span>
      </span>

      <Button
        variant="secondary"
        size="sm"
        disabled={currentPage >= lastPage}
        onClick={() => onPageChange(currentPage + 1)}
        className="flex items-center gap-1"
      >
        <span>Berikutnya</span>
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  )
}
