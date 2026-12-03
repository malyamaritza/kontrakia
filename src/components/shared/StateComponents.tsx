import { cn } from '@/lib/cn'
import { ShieldAlert, FileQuestion } from 'lucide-react'
import type { ModuleKey } from '@/components/shared/ModuleTile'
import { Button } from '@/components/ui/Button'

export interface StateProps {
  title: string
  description?: string
  module?: ModuleKey
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

const MODULE_ICON_TONE: Record<ModuleKey, string> = {
  jobs: 'bg-mod-sand-bg text-mod-sand-fg',
  auctions: 'bg-mod-sand-bg text-mod-sand-fg',
  bids: 'bg-mod-sand-bg text-mod-sand-fg',
  search: 'bg-mod-sand-bg text-mod-sand-fg',
  contracts: 'bg-mod-bay-bg text-mod-bay-fg',
  payments: 'bg-mod-rust-bg text-mod-rust-fg',
  activity: 'bg-mod-mist-bg text-mod-mist-fg',
  notifications: 'bg-mod-mist-bg text-mod-mist-fg',
  history: 'bg-mod-mist-bg text-mod-mist-fg',
  profile: 'bg-mod-mist-bg text-mod-mist-fg',
}

function EmptyLineIllustration({ module }: { module?: ModuleKey }) {
  if (module === 'payments') {
    return (
      <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="13" width="34" height="22" rx="4" />
        <path d="M7 20h34" />
        <path d="M14 28h10" />
        <circle cx="33" cy="28" r="2" />
      </svg>
    )
  }
  if (module === 'contracts') {
    return (
      <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 8h15l9 9v23a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z" />
        <path d="M29 8v9h9" />
        <path d="M18 24h12M18 30h8" />
      </svg>
    )
  }
  if (module === 'notifications') {
    return (
      <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 20a8 8 0 1 1 16 0c0 7 3 10 4 12H12c1-2 4-5 4-12Z" />
        <path d="M21 36a3 3 0 0 0 6 0" />
      </svg>
    )
  }
  return (
    <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19l4-8h22l4 8v17a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V19Z" />
      <path d="M9 19h10l2 4h6l2-4h10" />
    </svg>
  )
}

function ErrorLineIllustration() {
  return (
    <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 9 7 38h34L24 9Z" />
      <path d="M24 20v9" />
      <circle cx="24" cy="33" r="1" fill="currentColor" />
    </svg>
  )
}

export function EmptyState({
  title,
  description,
  module,
  action,
  className,
}: StateProps) {
  const toneClass = module ? MODULE_ICON_TONE[module] : 'bg-paper-sunken text-ink-soft'
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-10 border border-line rounded-card bg-surface',
        className
      )}
    >
      <div className={cn('w-14 h-14 rounded-card flex items-center justify-center mb-4', toneClass)}>
        <EmptyLineIllustration module={module} />
      </div>
      <h3 className="font-display font-semibold text-base text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-md mb-5">{description}</p>}
      {action && (
        <Button onClick={action.onClick} variant="primary" size="md">
          {action.label}
        </Button>
      )}
    </div>
  )
}

export function ErrorState({
  title = 'Terjadi kesalahan',
  description = 'Gagal memuat data dari server. Silakan coba beberapa saat lagi.',
  action,
  className,
}: StateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-10 border border-danger-fg/20 rounded-card bg-danger-bg/20',
        className
      )}
    >
      <div className="w-14 h-14 rounded-card bg-danger-bg flex items-center justify-center text-danger-fg mb-4">
        <ErrorLineIllustration />
      </div>
      <h3 className="font-display font-semibold text-base text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-md mb-5">{description}</p>}
      {action ? (
        <Button onClick={action.onClick} variant="primary" size="md">
          {action.label}
        </Button>
      ) : (
        <Button onClick={() => window.location.reload()} variant="primary" size="md">
          Muat ulang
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
