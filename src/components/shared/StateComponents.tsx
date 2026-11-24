import { cn } from '@/lib/cn'
import { Inbox, AlertTriangle, ShieldAlert, FileQuestion } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export interface StateProps {
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: StateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-12 border border-line rounded-card bg-surface',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 mb-4">
        <Inbox className="w-7 h-7" />
      </div>
      <h3 className="font-display font-bold text-lg text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-md mb-6">{description}</p>}
      {action && (
        <Button onClick={action.onClick} variant="primary" size="md">
          {action.label}
        </Button>
      )}
    </div>
  )
}

export function ErrorState({
  title = 'Terjadi Kesalahan',
  description = 'Gagal memuat data dari server. Silakan coba beberapa saat lagi.',
  action,
  className,
}: StateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-12 border border-danger-fg/20 rounded-card bg-danger-bg/20',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-danger-bg flex items-center justify-center text-danger-fg mb-4">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h3 className="font-display font-bold text-lg text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-md mb-6">{description}</p>}
      {action ? (
        <Button onClick={action.onClick} variant="primary" size="md">
          {action.label}
        </Button>
      ) : (
        <Button onClick={() => window.location.reload()} variant="primary" size="md">
          Muat Ulang
        </Button>
      )}
    </div>
  )
}

export function ForbiddenState({
  title = 'Akses Ditolak',
  description = 'Anda tidak memiliki wewenang atau hak akses untuk melihat data pada halaman ini.',
  action,
  className,
}: StateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-12 border border-line rounded-card bg-surface',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-warning-bg flex items-center justify-center text-warning-fg mb-4">
        <ShieldAlert className="w-7 h-7" />
      </div>
      <h3 className="font-display font-bold text-lg text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-md mb-6">{description}</p>}
      {action && (
        <Button onClick={action.onClick} variant="secondary" size="md">
          {action.label}
        </Button>
      )}
    </div>
  )
}

export function NotFoundState({
  title = 'Data Tidak Ditemukan',
  description = 'Informasi atau pekerjaan yang Anda cari tidak tersedia atau sudah dihapus.',
  action,
  className,
}: StateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-12 border border-line rounded-card bg-surface',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-neutral-bg flex items-center justify-center text-ink-soft mb-4">
        <FileQuestion className="w-7 h-7" />
      </div>
      <h3 className="font-display font-bold text-lg text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-md mb-6">{description}</p>}
      {action && (
        <Button onClick={action.onClick} variant="secondary" size="md">
          {action.label}
        </Button>
      )}
    </div>
  )
}
