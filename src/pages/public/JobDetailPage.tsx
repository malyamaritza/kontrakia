import { useParams, Link } from 'react-router-dom'
import { useJob } from '@/features/jobs/hooks'
import { useMe } from '@/features/auth/hooks'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { PriceTag } from '@/components/shared/PriceTag'
import { DateText } from '@/components/shared/DateText'
import { FileLink } from '@/components/shared/FileLink'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { NotFoundState } from '@/components/shared/StateComponents'
import { BidPanel } from '@/features/bids/BidPanel'
import { BidderLeaderboard } from '@/features/bids/BidderLeaderboard'
import { StickyActionBar } from '@/components/shared/StickyActionBar'
import { getSchemeLabel } from '@/lib/payment'
import { ArrowLeft, MapPin, Calendar, Tag, ShieldCheck, User } from 'lucide-react'

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const jobId = parseInt(id || '0', 10)
  const { data: job, isLoading, isError } = useJob(jobId)
  const { data: user } = useMe()

  if (isLoading) {
    return (
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 space-y-6" aria-busy="true">
        <Skeleton className="h-10 w-2/3" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Skeleton className="lg:col-span-8 h-96 rounded-card" />
          <Skeleton className="lg:col-span-4 h-80 rounded-card" />
        </div>
      </div>
    )
  }

  if (isError || !job) {
    return (
      <div className="max-w-[800px] mx-auto py-12 px-5">
        <NotFoundState
          title="Pekerjaan Tidak Ditemukan"
          description="Pekerjaan yang Anda cari tidak tersedia atau sudah dihapus."
          action={{ label: 'Kembali ke Katalog', onClick: () => window.history.back() }}
        />
      </div>
    )
  }

  const isOwner = user?.role === 'requester' && user.id === job.requester_id
  const canVendorBid = user?.role === 'vendor' && job.status === 'open'

  return (
    <div
      data-role={user?.role}
      className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 pb-24 lg:pb-12 space-y-6"
    >
      {/* Back button link */}
      <div>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke katalog pekerjaan</span>
        </Link>
      </div>

      {/* Header title & badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-line">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full">
              <Tag className="w-3 h-3" />
              <span>{job.category?.name || 'Kategori'}</span>
            </span>
            <StatusBadge status={job.status} domain="job" />
          </div>
          <h1 className="font-display font-bold text-2xl md:text-3xl text-ink">{job.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-ink-soft">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Tenggat Selesai: <DateText value={job.deadline} type="date" />
            </span>
          </div>
        </div>

        {isOwner && (
          <Link to={`/requester/jobs/${job.id}`}>
            <Button variant="primary" size="md">
              Kelola Pekerjaan Ini
            </Button>
          </Link>
        )}
      </div>

      {/* Main Two-Column Layout (Mobile: panel kanan di atas) */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8">
        {/* Right side panel (Cols 4) - rendered first in DOM for mobile order */}
        <div id="panel-penawaran" className="order-1 lg:order-2 lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <PriceTag
            amount={job.current_lowest_amount}
            bidsCount={job.bids_count}
            budgetMax={job.budget_max}
            endsAt={job.ends_at}
          />

          {/* Interactive BidPanel */}
          <BidPanel job={job} />

          {/* Papan Penawar */}
          <BidderLeaderboard job={job} />
        </div>

        {/* Left side details (Cols 8) */}
        <div className="order-2 lg:order-1 lg:col-span-8 space-y-6">
          {/* Deskripsi */}
          <section className="bg-surface border border-line rounded-card p-6 space-y-3">
            <h2 className="font-sans font-semibold text-base text-ink">Deskripsi kebutuhan</h2>
            <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </section>

          {/* Ruang Lingkup */}
          <section className="bg-surface border border-line rounded-card p-6 space-y-3">
            <h2 className="font-sans font-semibold text-base text-ink">Ruang lingkup pekerjaan</h2>
            <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">
              {job.scope_of_work}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-line text-sm">
              <div>
                <span className="text-xs font-semibold text-ink-soft">Jumlah Kebutuhan</span>
                <p className="font-semibold text-ink">{job.quantity ? `${job.quantity} item/paket` : 'Sesuai kesepakatan'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Skema Pembayaran</span>
                <p className="font-semibold text-ink">
                  {getSchemeLabel(job)}
                </p>
              </div>
            </div>
          </section>

          {/* Lampiran referensi */}
          {job.reference_file_url && (
            <section className="bg-surface border border-line rounded-card p-6 space-y-3 shadow-xs">
              <h2 className="font-display font-bold text-lg text-ink">Lampiran Referensi</h2>
              <FileLink url={job.reference_file_url} label="Buka Dokumen Referensi Pekerjaan" />
            </section>
          )}

          {/* Profil Pemilik Pekerjaan (Public without contact) */}
          <section className="bg-surface border border-line rounded-card p-6 space-y-3 shadow-xs">
            <h2 className="font-display font-bold text-lg text-ink">Tentang Pencari Jasa</h2>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-ink">{job.requester?.display_name || 'Pencari Jasa Terverifikasi'}</h4>
                <p className="text-xs text-ink-soft capitalize">
                  {job.requester?.entity_type === 'individual' ? 'Perorangan' : 'Badan Usaha'} • {job.requester?.location || job.location}
                </p>
              </div>
            </div>
            <p className="text-xs text-ink-soft/80 flex items-center gap-1 pt-2">
              <ShieldCheck className="w-4 h-4 text-brand-600 shrink-0" />
              Kontak hanya dibagikan secara privat setelah kontrak resmi disetujui kedua pihak.
            </p>
          </section>
        </div>
      </div>

      {canVendorBid && (
        <StickyActionBar
          bottomClassName="bottom-0"
          label={job.title}
          sublabel={`${job.bids_count ?? 0} penawar masuk`}
          action={
            <Button
              variant="primary"
              size="sm"
              className="bg-accent border-transparent text-white hover:opacity-90"
              onClick={() =>
                document.getElementById('panel-penawaran')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Ajukan penawaran
            </Button>
          }
        />
      )}
    </div>
  )
}
