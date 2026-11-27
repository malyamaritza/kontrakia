import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { FileLink } from '@/components/shared/FileLink'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { TypedConfirmDialog } from '@/components/shared/TypedConfirmDialog'
import { TYPED_CONFIRM } from '@/config/typedConfirm'
import { ReasonDialog } from '@/components/shared/ReasonDialog'
import { RecordPaymentDialog } from '@/features/payments/RecordPaymentDialog'
import { useContractPayments, useConfirmPayment, useRejectPayment } from '@/features/payments/hooks'
import { getPaymentActions } from '@/features/contracts/permissions'
import { getStageLabel } from '@/lib/payment'
import { toast } from 'sonner'
import type { Contract, Payment, Role } from '@/types/api'
import { CreditCard, ShieldCheck, Check, X, Send, AlertTriangle, RotateCcw } from 'lucide-react'

interface PaymentPanelProps {
  contract: Contract
  role: Role
  onRefetchContract?: () => void
}

export function PaymentPanel({
  contract,
  role,
  onRefetchContract,
}: PaymentPanelProps) {
  const { data: payments = [], isLoading, refetch } = useContractPayments(contract.id)

  const confirmMutation = useConfirmPayment()
  const rejectMutation = useRejectPayment()

  const [recordDialogPayment, setRecordDialogPayment] = useState<Payment | null>(null)
  const [confirmDialogPayment, setConfirmDialogPayment] = useState<Payment | null>(null)
  const [rejectDialogPayment, setRejectDialogPayment] = useState<Payment | null>(null)

  const handleConfirm = async () => {
    if (!confirmDialogPayment) return
    try {
      await confirmMutation.mutateAsync(confirmDialogPayment.id)
      setConfirmDialogPayment(null)
      toast.success('Pembayaran dikonfirmasi.')
      refetch()
      onRefetchContract?.()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal mengonfirmasi pembayaran.'
      toast.error(msg)
    }
  }

  const handleReject = async (reason: string) => {
    if (!rejectDialogPayment) return
    try {
      await rejectMutation.mutateAsync({ paymentId: rejectDialogPayment.id, reason })
      setRejectDialogPayment(null)
      toast.success('Pembayaran ditolak.')
      refetch()
      onRefetchContract?.()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal menolak pembayaran.'
      toast.error(msg)
    }
  }

  // Fallback initial list if payments endpoint is empty or loading
  const displayPayments = payments.length > 0 ? payments : []

  return (
    <Card className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
        <h3 className="font-display font-bold text-base text-ink flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-brand-600" />
          <span>Jadwal & Status Pembayaran Manual</span>
        </h3>
        <span className="text-2xs font-semibold bg-paper-sunken px-2.5 py-1 rounded text-ink-soft">
          Transfer Langsung di Luar Aplikasi
        </span>
      </div>

      {/* Pengingat Transfer Manual Sesuai design.md §9.3 */}
      <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-field text-xs text-amber-900 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span className="leading-relaxed">
          <strong>Perhatian:</strong> Transfer dilakukan langsung ke vendor, di luar aplikasi.
          Setelah transfer, catat pembayaran dan unggah buktinya di sini. Vendor akan memverifikasi
          rekeningnya dan mengonfirmasi penerimaan dana.
        </span>
      </div>

      {isLoading ? (
        <div className="space-y-3 py-4">
          <div className="h-16 bg-paper-sunken animate-pulse rounded-card" />
          {contract.payment_scheme !== 'full_after_completion' && (
            <div className="h-16 bg-paper-sunken animate-pulse rounded-card" />
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {displayPayments.map((p) => {
            const actions = getPaymentActions(p, role)
            const stageTitle =
              p.stage === 'dp'
                ? `Tahap 1: Uang Muka (${getStageLabel('dp', contract)})`
                : p.stage === 'final'
                ? `Tahap 2: Pelunasan Akhir (${getStageLabel('final', contract)})`
                : 'Pelunasan Penuh (100%)'

            const stageTiming =
              p.stage === 'dp'
                ? 'Jatuh tempo saat kontrak disetujui (sebelum mulai bekerja)'
                : 'Jatuh tempo setelah hasil pekerjaan selesai dan diterima'

            const rejectionMsg = p.rejection_reason || p.reject_reason

            return (
              <div
                key={p.id || p.stage}
                className={`p-4 rounded-card border transition-all ${
                  p.status === 'awaiting_confirmation'
                    ? 'border-amber-300 bg-amber-50/20'
                    : p.status === 'confirmed'
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : p.status === 'rejected'
                    ? 'border-danger-fg/30 bg-danger-bg/20'
                    : 'border-line bg-paper'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-bold text-sm text-ink">{stageTitle}</span>
                      <StatusBadge status={p.status} domain="payment" />
                    </div>

                    <p className="text-2xs text-ink-soft">{stageTiming}</p>

                    {(p.transaction_reference || p.paid_at) && (
                      <div className="flex items-center gap-3 text-xs text-ink-soft pt-1 flex-wrap">
                        {p.transaction_reference && (
                          <span>
                            Ref: <strong>{p.transaction_reference}</strong>
                          </span>
                        )}
                        {p.paid_at && (
                          <span>
                            Ditransfer pada <DateText value={p.paid_at} type="date" />
                          </span>
                        )}
                      </div>
                    )}

                    {p.proof_url && (
                      <div className="pt-1">
                        <FileLink
                          url={p.proof_url}
                          label="Lihat Bukti Transfer"
                          className="text-xs"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-line">
                    <div className="text-left md:text-right">
                      <span className="text-2xs text-ink-soft block font-semibold uppercase tracking-wider">
                        Nominal Tagihan
                      </span>
                      <span className="font-mono font-bold text-base sm:text-lg text-ink">
                        <MoneyText amount={p.amount} />
                      </span>
                    </div>

                    {/* Aksi Pencari Jasa: Catat Pembayaran */}
                    {actions.canRecord && (
                      <Button
                        variant={p.status === 'rejected' ? 'secondary' : 'primary'}
                        size="sm"
                        className="flex items-center gap-1.5 shadow-xs print:hidden"
                        onClick={() => setRecordDialogPayment(p)}
                      >
                        {p.status === 'rejected' ? (
                          <>
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Catat Ulang Pembayaran</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Catat Pembayaran</span>
                          </>
                        )}
                      </Button>
                    )}

                    {/* Aksi Vendor: Konfirmasi atau Tolak */}
                    {actions.canConfirm && (
                      <div className="flex items-center gap-2 print:hidden">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="text-danger-fg border-danger-fg/30 hover:bg-danger-bg/20 flex items-center gap-1"
                          onClick={() => setRejectDialogPayment(p)}
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Tolak</span>
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-700 flex items-center gap-1 shadow-xs"
                          onClick={() => setConfirmDialogPayment(p)}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Konfirmasi Diterima</span>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Banner Penolakan Pembayaran (Alur Rejected) */}
                {p.status === 'rejected' && rejectionMsg && (
                  <div className="mt-3 p-3 rounded-field bg-danger-bg/30 border border-danger-fg/20 text-xs text-danger-fg flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Pembayaran Ditolak oleh Vendor</p>
                      <p className="mt-0.5 italic">&ldquo;{rejectionMsg}&rdquo;</p>
                      {role === 'requester' && (
                        <p className="text-2xs text-ink-soft mt-1">
                          Silakan periksa kembali mutasi/rekening Anda dan catat ulang bukti
                          pembayaran yang valid melalui tombol di atas.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Dialog Catat Pembayaran */}
      <RecordPaymentDialog
        isOpen={!!recordDialogPayment}
        onClose={() => setRecordDialogPayment(null)}
        contractId={contract.id}
        payment={recordDialogPayment}
        dpPercent={contract.dp_percent}
        onSuccess={() => {
          refetch()
          onRefetchContract?.()
        }}
      />

      {/* Dialog Konfirmasi Penerimaan Dana oleh Vendor */}
      {TYPED_CONFIRM.confirm_payment.enabled ? (
        <TypedConfirmDialog
          open={!!confirmDialogPayment}
          onOpenChange={(open) => {
            if (!open) setConfirmDialogPayment(null)
          }}
          actionKey="confirm_payment"
          title="Konfirmasi Penerimaan Dana Pembayaran?"
          summary={
            <div className="space-y-1">
              <p>
                <span className="text-ink-soft">Tahap:</span>{' '}
                <strong>
                  {confirmDialogPayment ? getStageLabel(confirmDialogPayment.stage, contract) : '-'}
                </strong>
              </p>
              <p>
                <span className="text-ink-soft">Nominal:</span>{' '}
                <strong className="font-mono">
                  <MoneyText amount={confirmDialogPayment?.amount ?? 0} />
                </strong>
              </p>
            </div>
          }
          consequences={[
            'Pembayaran tercatat sah dan terkonfirmasi.',
            'Jika seluruh tahap lunas dan pekerjaan selesai, kontrak otomatis ditutup.',
          ]}
          confirmLabel="Konfirmasi sudah diterima"
          onConfirm={handleConfirm}
          isPending={confirmMutation.isPending}
        />
      ) : (
        <ConfirmDialog
          isOpen={!!confirmDialogPayment}
          onClose={() => setConfirmDialogPayment(null)}
          onConfirm={handleConfirm}
          title="Konfirmasi Penerimaan Dana Pembayaran?"
          description={`Pastikan Anda telah memeriksa mutasi rekening bank Anda dan dana sebesar Rp${confirmDialogPayment?.amount?.toLocaleString(
            'id-ID'
          )} telah benar-benar masuk.`}
          confirmLabel="Ya, Konfirmasi Sudah Diterima"
        />
      )}

      {/* Dialog Penolakan Pembayaran oleh Vendor */}
      <ReasonDialog
        isOpen={!!rejectDialogPayment}
        onClose={() => setRejectDialogPayment(null)}
        onSubmit={handleReject}
        title="Tolak Pembayaran Ini"
        description="Masukkan alasan penolakan secara jelas (misal: dana belum masuk ke mutasi rekening, nominal tidak sesuai, atau bukti buram/salah)."
        label="Alasan Penolakan Pembayaran"
        placeholder="Tuliskan alasan penolakan pembayaran (minimal 10 karakter)..."
        submitLabel="Tolak Pembayaran"
      />
    </Card>
  )
}
