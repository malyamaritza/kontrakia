import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useContract, useAcceptCompletion, useRequestRevision } from '@/features/contracts/hooks'
import { getContractActions } from '@/features/contracts/permissions'
import { useMe } from '@/features/auth/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MoneyText } from '@/components/shared/MoneyText'
import { Spinner } from '@/components/ui/Spinner'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ContractStepper } from '@/features/contracts/ContractStepper'
import { ApprovalStatus } from '@/features/contracts/ApprovalStatus'
import { ContractSummary } from '@/features/contracts/ContractSummary'
import { WorkUpdateTimeline } from '@/features/work/WorkUpdateTimeline'
import { WorkSubmissionForm } from '@/features/work/WorkSubmissionForm'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { ReasonDialog } from '@/components/shared/ReasonDialog'
import { NotFoundState, ForbiddenState } from '@/components/shared/StateComponents'
import { toast } from 'sonner'
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  CreditCard,
  Briefcase,
  AlertCircle,
  RotateCcw,
} from 'lucide-react'

export function ContractDetailPage() {
  const { id } = useParams<{ id: string }>()
  const contractId = parseInt(id || '0', 10)

  const { data: me } = useMe()
  const { data: contract, isLoading, isError, error, refetch } = useContract(contractId)

  const acceptMutation = useAcceptCompletion()
  const revisionMutation = useRequestRevision()

  const [confirmAcceptOpen, setConfirmAcceptOpen] = useState(false)
  const [revisionDialogOpen, setRevisionDialogOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  const errStatus = (error as { status?: number })?.status
  if (errStatus === 403) {
    return (
      <ForbiddenState
        title="Akses Ditolak"
        description="Anda bukan pihak yang terlibat dalam kontrak kerja sama ini."
        action={{ label: 'Kembali ke Daftar Kontrak', onClick: () => window.history.back() }}
      />
    )
  }

  if (isError || !contract) {
    return (
      <NotFoundState
        title="Kontrak Tidak Ditemukan"
        description="Kontrak kerja sama yang Anda tuju tidak ditemukan dalam sistem."
        action={{ label: 'Kembali ke Daftar Kontrak', onClick: () => window.history.back() }}
      />
    )
  }

  const role = me?.role || 'requester'
  const backUrl = role === 'requester' ? '/requester/contracts' : '/vendor/contracts'
  const actions = getContractActions(contract, role)

  // Find latest revision request if any
  const latestRevision = contract.work_updates?.find(
    (w) => w.update_type === 'revision_request'
  )

  const handleAcceptCompletion = async () => {
    try {
      await acceptMutation.mutateAsync(contract.id)
      setConfirmAcceptOpen(false)
      toast.success('Hasil pekerjaan berhasil diterima! Tahap pelunasan akhir kini dibuka.')
      refetch()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal menerima hasil pekerjaan.'
      toast.error(msg)
    }
  }

  const handleRequestRevision = async (reason: string) => {
    try {
      await revisionMutation.mutateAsync({ contractId: contract.id, reason })
      setRevisionDialogOpen(false)
      toast.success('Permintaan perbaikan telah dikirimkan kepada Vendor.')
      refetch()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal mengirimkan permintaan perbaikan.'
      toast.error(msg)
    }
  }

  return (
    <div className="space-y-6">
      <Link
        to={backUrl}
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-brand-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke daftar kontrak saya</span>
      </Link>

      <PageHeader
        title={`Kontrak #${contract.id}: ${contract.job?.title || 'Pekerjaan'}`}
        description={`Tenggat: ${contract.deadline} • Dibuat pada ${contract.created_at}`}
        badge={<StatusBadge status={contract.status} domain="contract" />}
        action={
          <div className="text-right">
            <span className="text-2xs font-semibold uppercase tracking-wider text-ink-soft block">
              Nilai Kontrak
            </span>
            <span className="font-mono font-bold text-lg text-brand-700">
              <MoneyText amount={contract.total_price} />
            </span>
          </div>
        }
      />

      {/* Stepper Progres Kontrak */}
      <ContractStepper status={contract.status} />

      {/* Banner Selesai */}
      {contract.status === 'closed' && (
        <div className="p-4 rounded-card bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold">Kerja Sama Selesai Penuh</p>
            <p className="text-xs text-emerald-700 mt-0.5">
              Hasil pekerjaan telah diterima dengan baik oleh Pencari Jasa dan seluruh kewajiban
              pembayaran manual telah terkonfirmasi lunas.
            </p>
          </div>
        </div>
      )}

      {/* Banner Dibatalkan */}
      {contract.status === 'cancelled' && (
        <div className="p-4 rounded-card bg-danger-bg/40 border border-danger-fg/30 text-danger-fg flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-danger-fg shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold">Kontrak Dibatalkan</p>
            <p className="text-xs mt-0.5">
              {contract.cancellation_reason ||
                contract.cancel_reason ||
                'Kontrak ini telah dibatalkan.'}
            </p>
          </div>
        </div>
      )}

      {/* 1. Status Persetujuan Kedua Pihak */}
      <ApprovalStatus contract={contract} role={role} />

      {/* 2. Ringkasan & Ruang Lingkup Kontrak */}
      <ContractSummary contract={contract} />

      {/* 3. Pelaksanaan Pekerjaan (Stage 7) */}
      <Card className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg text-ink flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-brand-600" />
              <span>Pelaksanaan & Log Pekerjaan</span>
            </h3>
            <p className="text-xs text-ink-soft">
              Pembaruan progres pengerjaan, serah terima hasil kerja, dan perbaikan revisi.
            </p>
          </div>

          {/* Aksi Terima Hasil / Minta Perbaikan untuk Pencari Jasa saat awaiting_acceptance */}
          {actions.canAcceptOrRevise && (
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="secondary"
                size="sm"
                className="flex items-center gap-1.5 text-amber-700 border-amber-300 hover:bg-amber-50"
                onClick={() => setRevisionDialogOpen(true)}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Minta Perbaikan</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 shadow-sm"
                onClick={() => setConfirmAcceptOpen(true)}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Terima Hasil Pekerjaan</span>
              </Button>
            </div>
          )}
        </div>

        {/* Gerbang DP Banner untuk Vendor */}
        {actions.waitingForDp && (
          <div className="p-4 rounded-card bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Menunggu DP Dikonfirmasi Sebelum Bekerja</p>
              <p className="mt-0.5 leading-relaxed">
                Kontrak ini menggunakan skema Uang Muka (DP 50%). Anda baru dapat memulai pengerjaan
                dan mengirimkan pembaruan setelah Pencari Jasa mencatat pembayaran DP serta Anda
                mengonfirmasi penerimaan dananya.
              </p>
            </div>
          </div>
        )}

        {/* Banner Permintaan Revisi Aktif */}
        {contract.status === 'revision_requested' && latestRevision && (
          <div className="p-4 rounded-card bg-amber-50 border border-amber-300 text-amber-900 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-800">
              <RotateCcw className="w-4 h-4 text-amber-600" />
              <span>Pencari Jasa Meminta Perbaikan (Revisi)</span>
            </div>
            <p className="italic bg-paper p-3 rounded-field border border-amber-200 text-ink whitespace-pre-line leading-relaxed">
              &ldquo;{latestRevision.description || latestRevision.message}&rdquo;
            </p>
            <p className="text-2xs text-amber-700">
              {role === 'vendor'
                ? 'Harap tinjau catatan perbaikan di atas, lakukan revisi, lalu serahkan kembali hasil pekerjaan melalui formulir di bawah.'
                : 'Menunggu vendor pelaksana menyelesaikan perbaikan dan menyerahkan kembali hasil pekerjaan.'}
            </p>
          </div>
        )}

        {/* Banner Menunggu Penerimaan Hasil untuk Vendor */}
        {contract.status === 'awaiting_acceptance' && role === 'vendor' && (
          <div className="p-4 rounded-card bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Hasil Pekerjaan Telah Diserahkan</p>
              <p className="mt-0.5 leading-relaxed">
                Hasil pekerjaan Anda sedang ditinjau oleh Pencari Jasa. Pencari Jasa dapat menerima
                hasil atau meminta perbaikan jika ada hal yang belum terpenuhi.
              </p>
            </div>
          </div>
        )}

        {/* Form Pengiriman Progres / Hasil untuk Vendor */}
        {(actions.canSubmitProgress || actions.canSubmitCompletion) && (
          <WorkSubmissionForm
            contractId={contract.id}
            status={contract.status}
            onSuccess={() => refetch()}
          />
        )}

        {/* Timeline Log Pembaruan Pekerjaan */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            Riwayat Pembaruan & Log Pengerjaan
          </h4>
          <WorkUpdateTimeline updates={contract.work_updates || []} />
        </div>
      </Card>

      {/* 4. Panel Ringkasan Pembayaran (Preview / Penyiapan Stage 8) */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h3 className="font-display font-bold text-base text-ink flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-brand-600" />
            <span>Jadwal & Status Pembayaran Manual</span>
          </h3>
          <span className="text-2xs font-semibold bg-paper-sunken px-2.5 py-1 rounded text-ink-soft">
            Transfer Langsung di Luar Aplikasi
          </span>
        </div>

        <div className="p-3 bg-amber-50 border border-amber-200 rounded-field text-xs text-amber-800 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            <strong>Perhatian Pembayaran Manual:</strong> Seluruh pembayaran dilakukan melalui
            transfer bank langsung antar pihak di luar aplikasi. Pencari Jasa mengunggah bukti
            transfer, dan Vendor wajib memverifikasi serta mengonfirmasi penerimaan dana.
          </span>
        </div>

        <div className="space-y-3 pt-2">
          {contract.payment_scheme === 'dp_50_50' ? (
            <>
              <div className="p-3 rounded-field bg-paper-sunken border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-ink block">Tahap 1: Uang Muka (DP 50%)</span>
                  <span className="text-2xs text-ink-soft">
                    Dibayarkan sebelum pengerjaan dimulai
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-sm text-ink">
                    <MoneyText amount={contract.dp_amount} />
                  </span>
                  <span className="px-2 py-0.5 rounded bg-paper text-ink-soft border border-line text-2xs font-semibold">
                    {contract.status === 'awaiting_approval'
                      ? 'Menunggu Persetujuan'
                      : 'Tahap 1'}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-field bg-paper-sunken border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-ink block">Tahap 2: Pelunasan Akhir (50%)</span>
                  <span className="text-2xs text-ink-soft">
                    Dibayarkan setelah hasil pekerjaan selesai dan diterima
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-sm text-ink">
                    <MoneyText amount={contract.final_amount} />
                  </span>
                  <span className="px-2 py-0.5 rounded bg-paper text-ink-soft border border-line text-2xs font-semibold">
                    {contract.status === 'completed'
                      ? 'Siap Dibayarkan'
                      : 'Setelah Selesai Diterima'}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="p-3 rounded-field bg-paper-sunken border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-bold text-ink block">Pelunasan Penuh (100%)</span>
                <span className="text-2xs text-ink-soft">
                  Dibayarkan satu kali setelah seluruh hasil pekerjaan selesai dan diterima
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-sm text-ink">
                  <MoneyText amount={contract.total_price} />
                </span>
                <span className="px-2 py-0.5 rounded bg-paper text-ink-soft border border-line text-2xs font-semibold">
                  {contract.status === 'completed'
                    ? 'Siap Dibayarkan'
                    : 'Setelah Selesai Diterima'}
                </span>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Dialog Terima Hasil */}
      <ConfirmDialog
        isOpen={confirmAcceptOpen}
        onClose={() => setConfirmAcceptOpen(false)}
        onConfirm={handleAcceptCompletion}
        title="Terima Hasil Pekerjaan Ini?"
        description="Pastikan Anda telah memeriksa berkas lampiran dan penjelasan hasil pekerjaan yang dikirimkan oleh Vendor. Setelah diterima, kontrak akan berlanjut ke tahap pembayaran pelunasan."
        confirmLabel="Ya, Terima Hasil Pekerjaan"
      />

      {/* Dialog Minta Perbaikan (Revisi) */}
      <ReasonDialog
        isOpen={revisionDialogOpen}
        onClose={() => setRevisionDialogOpen(false)}
        onSubmit={handleRequestRevision}
        title="Minta Perbaikan Hasil Pekerjaan"
        description="Jelaskan secara spesifik apa saja yang perlu diperbaiki atau disesuaikan oleh Vendor agar hasil kerja memenuhi kesepakatan ruang lingkup."
        label="Catatan Permintaan Perbaikan (Revisi)"
        placeholder="Tuliskan catatan perbaikan secara rinci (minimal 10 karakter)..."
        submitLabel="Kirim Permintaan Perbaikan"
      />
    </div>
  )
}

