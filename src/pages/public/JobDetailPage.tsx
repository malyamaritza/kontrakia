import { useParams, Link } from 'react-router-dom'
import { useJob } from '@/features/jobs/hooks'
import { useMe } from '@/features/auth/hooks'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { PriceTag } from '@/components/shared/PriceTag'
import { DateText } from '@/components/shared/DateText'
import { FileLink } from '@/components/shared/FileLink'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { NotFoundState } from '@/components/shared/StateComponents'
import { ArrowLeft, MapPin, Calendar, Tag, ShieldCheck, User } from 'lucide-react'

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const jobId = parseInt(id || '0', 10)
  const { data: job, isLoading, isError } = useJob(jobId)
  const { data: user } = useMe()

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" />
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
  const isVendor = user?.role === 'vendor'

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 space-y-6">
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
        <div className="order-1 lg:order-2 lg:col-span-4 space-y-6">
          <PriceTag
            amount={job.current_lowest_amount}
            bidsCount={job.bids_count}
            budgetMax={job.budget_max}
            endsAt={job.ends_at}
          />

          {/* Action / Bid Panel */}
          <Card className="p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-ink">Status Penawaran</h3>

            {job.status !== 'open' ? (
              <p className="text-sm text-ink-soft">
                Lelang ini telah ditutup. Tidak lagi menerima penawaran baru.
              </p>
            ) : isOwner ? (
              <div className="p-3 bg-paper rounded-field text-xs text-ink-soft space-y-2">
                <p>Anda adalah pemilik pekerjaan ini.</p>
                <Link to={`/requester/jobs/${job.id}`}>
                  <Button variant="secondary" size="sm" className="w-full">
                    Lihat Evaluasi Penawaran
                  </Button>
                </Link>
              </div>
            ) : isVendor ? (
              <div className="space-y-4">
                <div className="p-3 bg-brand-50 text-brand-700 rounded-field text-xs">
                  <p className="font-semibold">Panel Penawaran Vendor</p>
                  <p className="mt-1">
                    Form pengajuan penawaran lengkap akan diaktifkan penuh pada Stage 5 (Lelang & Penawaran).
                  </p>
                </div>
                <Button variant="primary" size="md" className="w-full" disabled>
                  Ajukan Penawaran
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-ink-soft">
                  Masuk sebagai akun Vendor untuk mengajukan penawaran harga pada pekerjaan ini.
                </p>
                <Link to={`/login?redirect=/jobs/${job.id}`}>
                  <Button variant="primary" size="md" className="w-full">
                    Masuk untuk Menawar
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        </div>

        {/* Left side details (Cols 8) */}
        <div className="order-2 lg:order-1 lg:col-span-8 space-y-8">
          {/* Deskripsi */}
          <section className="bg-surface border border-line rounded-card p-6 space-y-3 shadow-xs">
            <h2 className="font-display font-bold text-lg text-ink">Deskripsi Kebutuhan</h2>
            <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </section>

          {/* Ruang Lingkup */}
          <section className="bg-surface border border-line rounded-card p-6 space-y-3 shadow-xs">
            <h2 className="font-display font-bold text-lg text-ink">Ruang Lingkup Pekerjaan</h2>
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
                  {job.payment_scheme === 'dp_50_50' ? 'DP 50% + Pelunasan 50%' : 'Pelunasan 100% setelah selesai'}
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
    </div>
  )
}
