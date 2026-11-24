import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useJob, usePublishJob, useCancelJob } from '@/features/jobs/hooks'
import { useContracts } from '@/features/contracts/hooks'
import { BidList } from '@/features/bids/BidList'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { PriceTag } from '@/components/shared/PriceTag'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { ReasonDialog } from '@/components/shared/ReasonDialog'
import { NotFoundState } from '@/components/shared/StateComponents'
import { toast } from 'sonner'
import { ArrowLeft, Edit, Send, XCircle, FileText, CheckCircle2, ArrowRight, PlusCircle } from 'lucide-react'

export function RequesterJobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const jobId = parseInt(id || '0', 10)
  const { data: job, isLoading, isError, refetch } = useJob(jobId)
  const { data: contractsData } = useContracts()

  const publishMutation = usePublishJob()
  const cancelMutation = useCancelJob()

  const [confirmPublishOpen, setConfirmPublishOpen] = useState(false)
  const [reasonCancelOpen, setReasonCancelOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (isError || !job) {
    return (
      <NotFoundState
        title="Pekerjaan Tidak Ditemukan"
        description="Pekerjaan yang Anda cari tidak tersedia."
        action={{ label: 'Kembali ke Daftar Pekerjaan', onClick: () => window.history.back() }}
      />
    )
  }

  const linkedContract = contractsData?.data.find((c) => c.job_id === job.id)

  const handlePublish = async () => {
    try {
      await publishMutation.mutateAsync(job.id)
      setConfirmPublishOpen(false)
      toast.success('Pekerjaan berhasil dipublikasikan dan lelang terbuka!')
      refetch()
    } catch {
      toast.error('Gagal mempublikasikan pekerjaan.')
    }
  }

  const handleCancel = async (reason: string) => {
    try {
      await cancelMutation.mutateAsync({ id: job.id, reason })
      setReasonCancelOpen(false)
      toast.success('Pekerjaan berhasil dibatalkan.')
      refetch()
    } catch {
      toast.error('Gagal membatalkan pekerjaan.')
    }
  }

  const canCancel = job.status === 'open' || job.status === 'draft'

  return (
    <div className="space-y-6">
      <Link
        to="/requester/jobs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-brand-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke daftar pekerjaan saya</span>
      </Link>

      <PageHeader
        title={job.title}
        description={`Kategori: ${job.category?.name || 'Umum'} • Lokasi: ${job.location}`}
        badge={<StatusBadge status={job.status} domain="job" />}
        action={
          <div className="flex items-center gap-3">
            {job.status === 'draft' && (
              <>
                <Link to={`/requester/jobs/${job.id}/edit`}>
                  <Button variant="secondary" size="md" className="flex items-center gap-1.5">
                    <Edit className="w-4 h-4" />
                    <span>Edit Draft</span>
                  </Button>
                </Link>
                <Button
                  variant="primary"
                  size="md"
                  className="flex items-center gap-1.5"
                  onClick={() => setConfirmPublishOpen(true)}
                  isLoading={publishMutation.isPending}
                >
                  <Send className="w-4 h-4" />
                  <span>Publikasikan</span>
                </Button>
              </>
            )}

            {canCancel && (
              <Button
                variant="danger"
                size="md"
                className="flex items-center gap-1.5"
                onClick={() => setReasonCancelOpen(true)}
                isLoading={cancelMutation.isPending}
              >
                <XCircle className="w-4 h-4" />
                <span>Batalkan Pekerjaan</span>
              </Button>
            )}
          </div>
        }
      />

      {/* Banner status: awarded / contracted */}
      {(job.status === 'awarded' || job.status === 'contracted') && (
        <div className="p-4 rounded-card bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">
                {job.status === 'contracted'
                  ? 'Pekerjaan Telah Dikontrakkan & Aktif Berjalan'
                  : 'Pemenang Telah Dipilih (Menunggu Persetujuan Kontrak)'}
              </p>
              <p className="text-xs text-emerald-700 mt-0.5">
                Proses pengadaan telah menghasilkan vendor terpilih. Silakan pantau perkembangan
                kontrak, pembayaran, dan hasil kerja di halaman detail kontrak.
              </p>
            </div>
          </div>
          {linkedContract && (
            <Link to={`/requester/contracts/${linkedContract.id}`} className="shrink-0">
              <Button variant="primary" size="sm" className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700">
                <span>Buka Kontrak</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          )}
        </div>
      )}

      {/* Banner status: no_award */}
      {job.status === 'no_award' && (
        <div className="p-4 rounded-card bg-paper-sunken border border-line text-ink flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-bold text-sm text-ink">Lelang Ditutup Tanpa Pemenang</p>
            <p className="text-xs text-ink-soft">
              {job.cancellation_reason || 'Tidak ada penawaran vendor yang dipilih untuk pekerjaan ini.'}
            </p>
          </div>
          <Link to="/requester/jobs/new" className="shrink-0">
            <Button variant="primary" size="sm" className="flex items-center gap-1.5">
              <PlusCircle className="w-4 h-4" />
              <span>Buat Pekerjaan Baru</span>
            </Button>
          </Link>
        </div>
      )}

      {/* Banner status: cancelled */}
      {job.status === 'cancelled' && job.cancellation_reason && (
        <div className="p-4 rounded-card bg-danger-bg/40 border border-danger-fg/30 text-danger-fg text-sm space-y-1">
          <p className="font-bold">Pekerjaan Dibatalkan</p>
          <p className="text-xs">{job.cancellation_reason}</p>
        </div>
      )}

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-ink">Deskripsi Kebutuhan</h3>
            <p className="text-sm text-ink-soft whitespace-pre-line leading-relaxed">
              {job.description}
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-ink">Ruang Lingkup Pekerjaan</h3>
            <p className="text-sm text-ink-soft whitespace-pre-line leading-relaxed">
              {job.scope_of_work}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-line text-sm">
              <div>
                <span className="text-xs font-semibold text-ink-soft">Jumlah Kebutuhan</span>
                <p className="font-semibold text-ink">{job.quantity || 'Sesuai kesepakatan'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Tenggat Selesai</span>
                <p className="font-semibold text-ink"><DateText value={job.deadline} type="date" /></p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Skema Pembayaran</span>
                <p className="font-semibold text-ink">
                  {job.payment_scheme === 'dp_50_50' ? 'DP 50% + 50%' : 'Pelunasan 100%'}
                </p>
              </div>
            </div>
          </Card>

          {/* Evaluasi Penawaran Masuk */}
          {job.status !== 'draft' && job.status !== 'no_award' && (
            <BidList jobId={job.id} jobStatus={job.status} />
          )}
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-4 space-y-6">
          <PriceTag
            amount={job.current_lowest_amount}
            bidsCount={job.bids_count}
            budgetMax={job.budget_max}
            endsAt={job.ends_at}
          />

          <Card className="p-6 space-y-4 text-sm">
            <h4 className="font-display font-bold text-base text-ink">Ketentuan Lelang</h4>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-semibold text-ink-soft">Harga Batas Bawah (Floor)</span>
                <p className="font-semibold font-mono text-ink"><MoneyText amount={job.price_floor} /></p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Batas Waktu Penutupan</span>
                <p className="font-semibold text-ink"><DateText value={job.ends_at} type="datetime" /></p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Tautan Publik</span>
                <div className="pt-1">
                  <Link
                    to={`/jobs/${job.id}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-xs text-brand-600 font-semibold hover:underline"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Buka Tampilan Publik</span>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmPublishOpen}
        onClose={() => setConfirmPublishOpen(false)}
        onConfirm={handlePublish}
        title="Publikasikan Pekerjaan Ini?"
        description="Setelah dipublikasikan, lelang akan dibuka untuk penawaran dari vendor. Ruang lingkup dan ketentuan harga batas bawah tidak dapat diubah kembali."
        confirmLabel="Ya, Publikasikan Sekarang"
      />

      <ReasonDialog
        isOpen={reasonCancelOpen}
        onClose={() => setReasonCancelOpen(false)}
        onSubmit={handleCancel}
        title="Batalkan Pekerjaan Ini"
        description="Pekerjaan yang dibatalkan akan ditutup secara permanen dan tidak dapat dibuka kembali."
        label="Alasan Pembatalan"
        placeholder="Tuliskan alasan pembatalan pekerjaan ini (minimal 10 karakter)..."
        submitLabel="Batalkan Pekerjaan"
      />
    </div>
  )
}
