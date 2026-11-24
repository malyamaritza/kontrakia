import { useParams, Link } from 'react-router-dom'
import { useContract } from '@/features/contracts/hooks'
import { useMe } from '@/features/auth/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MoneyText } from '@/components/shared/MoneyText'
import { Spinner } from '@/components/ui/Spinner'
import { Card } from '@/components/ui/Card'
import { ContractStepper } from '@/features/contracts/ContractStepper'
import { ApprovalStatus } from '@/features/contracts/ApprovalStatus'
import { ContractSummary } from '@/features/contracts/ContractSummary'
import { NotFoundState, ForbiddenState } from '@/components/shared/StateComponents'
import { ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, CreditCard, Clock } from 'lucide-react'

export function ContractDetailPage() {
  const { id } = useParams<{ id: string }>()
  const contractId = parseInt(id || '0', 10)

  const { data: me } = useMe()
  const { data: contract, isLoading, isError, error } = useContract(contractId)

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

      {/* 3. Panel Ringkasan Pembayaran (Preview / Penyiapan Stage 8) */}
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
                    Setelah Selesai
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
                  Setelah Selesai
                </span>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 4. Timeline Pelaksanaan Pekerjaan (Stage 7 Preview) */}
      <Card className="p-6 space-y-3">
        <h3 className="font-display font-bold text-base text-ink flex items-center gap-2">
          <Clock className="w-4 h-4 text-brand-600" />
          <span>Pelaksanaan & Log Pekerjaan</span>
        </h3>
        <p className="text-xs text-ink-soft">
          Log pengiriman progres, lampiran hasil kerja, revisi, dan serah terima akan aktif
          sepenuhnya pada tahap pengerjaan (Stage 7).
        </p>
      </Card>
    </div>
  )
}
