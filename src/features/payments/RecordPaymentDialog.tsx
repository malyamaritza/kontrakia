import { useState, useId } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { MoneyText } from '@/components/shared/MoneyText'
import { FileUpload } from '@/components/shared/FileUpload'
import { useRecordPayment } from '@/features/payments/hooks'
import { getStageLabel } from '@/lib/payment'
import { toast } from 'sonner'
import type { Payment } from '@/types/api'
import { ShieldCheck, Send } from 'lucide-react'

interface RecordPaymentDialogProps {
  isOpen: boolean
  onClose: () => void
  contractId: number
  payment: Payment | null
  dpPercent?: number | null
  onSuccess?: () => void
}

export function RecordPaymentDialog({
  isOpen,
  onClose,
  contractId,
  payment,
  dpPercent,
  onSuccess,
}: RecordPaymentDialogProps) {
  const recordMutation = useRecordPayment()
  const refId = useId()
  const dateId = useId()

  const todayStr = new Date().toISOString().split('T')[0]
  const [transactionReference, setTransactionReference] = useState('')
  const [paidAt, setPaidAt] = useState(todayStr)
  const [proof, setProof] = useState<File | null>(null)
  const [errors, setErrors] = useState<{
    transaction_reference?: string
    paid_at?: string
    proof?: string
  }>({})

  if (!payment) return null

  const stageLabel =
    payment.stage === 'dp'
      ? `Tahap 1: Uang Muka (${getStageLabel('dp', dpPercent)})`
      : payment.stage === 'final'
      ? `Tahap 2: Pelunasan Akhir (${getStageLabel('final', dpPercent)})`
      : 'Pelunasan Penuh (100%)'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: { transaction_reference?: string; paid_at?: string; proof?: string } = {}
    if (!transactionReference.trim()) {
      newErrors.transaction_reference = 'Nomor referensi / nomor transaksi transfer wajib diisi.'
    }
    if (!paidAt) {
      newErrors.paid_at = 'Tanggal pembayaran wajib diisi.'
    } else {
      const selected = new Date(paidAt).getTime()
      const now = new Date(todayStr).getTime()
      if (selected > now) {
        newErrors.paid_at = 'Tanggal transfer tidak boleh di masa depan.'
      }
    }
    if (!proof) {
      newErrors.proof = 'Berkas bukti transfer wajib diunggah.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})

    try {
      const formData = new FormData()
      formData.append('stage', payment.stage)
      formData.append('method', 'bank_transfer')
      formData.append('transaction_reference', transactionReference.trim())
      formData.append('paid_at', paidAt)
      if (proof) {
        formData.append('proof', proof)
      }

      await recordMutation.mutateAsync({ contractId, data: formData })

      toast.success('Pembayaran dicatat. Menunggu konfirmasi vendor.')
      onClose()
      onSuccess?.()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal mencatat pembayaran.'
      toast.error(msg)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Catat Pembayaran Manual"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5 pt-1">
        {/* Ringkasan Tagihan (Read-Only) */}
        <div className="p-4 rounded-card bg-paper-sunken border border-line space-y-2">
          <div className="flex items-center justify-between text-xs text-ink-soft">
            <span className="font-semibold uppercase tracking-wider">{stageLabel}</span>
            <span className="px-2 py-0.5 rounded bg-brand-50 text-brand-700 font-semibold text-2xs">
              Metode: Transfer Bank
            </span>
          </div>

          <div className="flex items-baseline justify-between pt-1 border-t border-line">
            <span className="text-xs text-ink-soft">Nominal Tagihan Resmi:</span>
            <span className="font-mono font-bold text-lg text-brand-700">
              <MoneyText amount={payment.amount} />
            </span>
          </div>
        </div>

        {/* Info Pengingat Manual Sesuai design.md §9.3 */}
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-field text-xs text-amber-800 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            Transfer dilakukan langsung ke rekening vendor, di luar aplikasi. Pastikan nominal yang
            Anda transfer sesuai persis dengan nominal tagihan di atas.
          </span>
        </div>

        {/* Input No Referensi Transfer */}
        <div className="space-y-1">
          <label htmlFor={refId} className="block text-xs font-bold text-ink">
            Nomor Referensi Transaksi / Nama Rekening Pengirim <span className="text-danger-fg">*</span>
          </label>
          <input
            id={refId}
            type="text"
            value={transactionReference}
            onChange={(e) => {
              setTransactionReference(e.target.value)
              if (errors.transaction_reference) {
                setErrors((prev) => ({ ...prev, transaction_reference: undefined }))
              }
            }}
            placeholder="Contoh: TRX-20261124-001 atau Bank BCA a.n. Pengirim"
            className={`w-full text-xs p-2.5 rounded-field border bg-paper text-ink focus:outline-none focus:ring-2 ${
              errors.transaction_reference
                ? 'border-danger-fg focus:ring-danger-fg/20'
                : 'border-line focus:ring-brand-500/20'
            }`}
          />
          {errors.transaction_reference && (
            <p className="text-xs text-danger-fg font-medium">{errors.transaction_reference}</p>
          )}
        </div>

        {/* Input Tanggal Transfer */}
        <div className="space-y-1">
          <label htmlFor={dateId} className="block text-xs font-bold text-ink">
            Tanggal Transfer Dilakukan <span className="text-danger-fg">*</span>
          </label>
          <input
            id={dateId}
            type="date"
            max={todayStr}
            value={paidAt}
            onChange={(e) => {
              setPaidAt(e.target.value)
              if (errors.paid_at) {
                setErrors((prev) => ({ ...prev, paid_at: undefined }))
              }
            }}
            className={`w-full text-xs p-2.5 rounded-field border bg-paper text-ink focus:outline-none focus:ring-2 ${
              errors.paid_at
                ? 'border-danger-fg focus:ring-danger-fg/20'
                : 'border-line focus:ring-brand-500/20'
            }`}
          />
          {errors.paid_at && (
            <p className="text-xs text-danger-fg font-medium">{errors.paid_at}</p>
          )}
        </div>

        {/* Upload Bukti Transfer */}
        <div>
          <FileUpload
            label="Unggah Struk / Bukti Transfer *"
            hint="Format PDF, JPG, JPEG, PNG — maks 5 MB"
            value={proof}
            onChange={(file) => {
              setProof(file)
              if (file && errors.proof) {
                setErrors((prev) => ({ ...prev, proof: undefined }))
              }
            }}
            error={errors.proof}
          />
        </div>

        {/* Tombol Aksi */}
        <div className="flex justify-end items-center gap-3 pt-3 border-t border-line">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            disabled={recordMutation.isPending}
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={recordMutation.isPending}
            className="flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Kirim Bukti Pembayaran</span>
          </Button>
        </div>
      </form>
    </Modal>
  )
}
