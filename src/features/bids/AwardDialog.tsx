import { useState, useId } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { MoneyText } from '@/components/shared/MoneyText'
import { calcDpAmounts } from '@/lib/payment'
import { useAwardJob } from '@/features/contracts/hooks'
import { toast } from 'sonner'
import type { Bid, PaymentScheme } from '@/types/api'
import { AlertCircle, CheckCircle, ShieldCheck } from 'lucide-react'

interface AwardDialogProps {
  isOpen: boolean
  onClose: () => void
  jobId: number
  selectedBid: Bid | null
  lowestBidAmount: number | null
}

export function AwardDialog({
  isOpen,
  onClose,
  jobId,
  selectedBid,
  lowestBidAmount,
}: AwardDialogProps) {
  const navigate = useNavigate()
  const awardMutation = useAwardJob()
  const reasonId = useId()

  const [paymentScheme, setPaymentScheme] = useState<PaymentScheme>('dp_50_50')
  const [skipReason, setSkipReason] = useState('')
  const [reasonError, setReasonError] = useState<string | null>(null)

  if (!selectedBid) return null

  const isNotLowest =
    lowestBidAmount !== null && selectedBid.amount > lowestBidAmount

  const { dpAmount: dpEstimate, finalAmount: finalEstimate } = calcDpAmounts(selectedBid.amount, 50)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isNotLowest && skipReason.trim().length < 10) {
      setReasonError('Alasan memilih bukan penawaran terendah wajib diisi minimal 10 karakter.')
      return
    }

    setReasonError(null)

    try {
      const contract = await awardMutation.mutateAsync({
        jobId,
        body: {
          bid_id: selectedBid.id,
          payment_scheme: paymentScheme,
          skip_reason: isNotLowest ? skipReason.trim() : undefined,
        },
      })

      toast.success('Pemenang berhasil dipilih dan kontrak telah dibuat!')
      onClose()
      navigate(`/requester/contracts/${contract.id}`)
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal memilih pemenang lelang.'
      toast.error(msg)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Pilih Vendor & Buat Kontrak"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6 pt-2">
        {/* Ringkasan Bid Terpilih */}
        <div className="p-4 rounded-card bg-paper-sunken border border-line space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Vendor Terpilih
            </span>
            <span className="text-xs font-medium text-ink-soft">
              {selectedBid.vendor?.location || 'Lokasi tidak dicantumkan'}
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <div>
              <p className="font-display font-bold text-base text-ink">
                {selectedBid.vendor?.display_name || 'Vendor'}
              </p>
              <p className="text-xs text-ink-soft capitalize">
                Tipe: {selectedBid.vendor?.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-ink-soft block">Nilai Penawaran</span>
              <span className="font-mono font-bold text-lg text-brand-700">
                <MoneyText amount={selectedBid.amount} />
              </span>
            </div>
          </div>
        </div>

        {/* Peringatan jika bukan penawaran terendah */}
        {isNotLowest && (
          <div className="p-4 rounded-card bg-amber-50 border border-amber-200 text-amber-900 text-sm space-y-2">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-800">
                  Perhatian: Penawaran ini bukan yang terendah
                </p>
                <p className="text-xs text-amber-700 mt-1">
                  Penawaran terendah yang masuk adalah{' '}
                  <strong className="font-mono">
                    <MoneyText amount={lowestBidAmount} />
                  </strong>
                  . Demi transparansi dan akuntabilitas lelang, harap berikan alasan mengapa Anda
                  memilih penawaran ini (misal: portofolio lebih relevan, reputasi, atau jadwal).
                </p>
              </div>
            </div>

            <div className="pt-2">
              <label
                htmlFor={reasonId}
                className="block text-xs font-bold text-amber-900 mb-1"
              >
                Alasan Pemilihan (Wajib, min. 10 karakter):
              </label>
              <textarea
                id={reasonId}
                rows={3}
                value={skipReason}
                onChange={(e) => {
                  setSkipReason(e.target.value)
                  if (reasonError && e.target.value.trim().length >= 10) {
                    setReasonError(null)
                  }
                }}
                className={`w-full text-xs p-2.5 rounded-field border bg-paper text-ink focus:outline-none focus:ring-2 ${
                  reasonError
                    ? 'border-danger-fg focus:ring-danger-fg/20'
                    : 'border-amber-300 focus:ring-amber-500/30'
                }`}
                placeholder="Jelaskan pertimbangan Anda memilih penawaran ini..."
              />
              {reasonError && (
                <p className="text-xs text-danger-fg mt-1 font-medium">{reasonError}</p>
              )}
            </div>
          </div>
        )}

        {/* Pilihan Skema Pembayaran */}
        <div className="space-y-3">
          <label className="block text-sm font-bold text-ink">
            Pilih Skema Pembayaran
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Opsi DP 50% + 50% */}
            <div
              onClick={() => setPaymentScheme('dp_50_50')}
              className={`p-4 rounded-card border-2 cursor-pointer transition-all ${
                paymentScheme === 'dp_50_50'
                  ? 'border-brand-600 bg-brand-50/40'
                  : 'border-line hover:border-line-strong bg-paper'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-ink">Uang Muka 50% + 50%</span>
                {paymentScheme === 'dp_50_50' && (
                  <CheckCircle className="w-4 h-4 text-brand-600" />
                )}
              </div>
              <p className="text-xs text-ink-soft mb-3">
                Pembayaran dua tahap: DP 50% di awal dan pelunasan 50% setelah pekerjaan selesai &
                disetujui.
              </p>
              <div className="pt-2 border-t border-line text-xs space-y-1">
                <div className="flex justify-between text-ink-soft">
                  <span>Perkiraan DP 50%:</span>
                  <span className="font-mono font-semibold text-ink">
                    <MoneyText amount={dpEstimate} />
                  </span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Perkiraan Pelunasan:</span>
                  <span className="font-mono font-semibold text-ink">
                    <MoneyText amount={finalEstimate} />
                  </span>
                </div>
              </div>
            </div>

            {/* Opsi Pelunasan 100% */}
            <div
              onClick={() => setPaymentScheme('full_after_completion')}
              className={`p-4 rounded-card border-2 cursor-pointer transition-all ${
                paymentScheme === 'full_after_completion'
                  ? 'border-brand-600 bg-brand-50/40'
                  : 'border-line hover:border-line-strong bg-paper'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-ink">Pelunasan Penuh (100%)</span>
                {paymentScheme === 'full_after_completion' && (
                  <CheckCircle className="w-4 h-4 text-brand-600" />
                )}
              </div>
              <p className="text-xs text-ink-soft mb-3">
                Pembayaran penuh dilakukan satu kali setelah seluruh hasil pekerjaan selesai dan
                Anda terima.
              </p>
              <div className="pt-2 border-t border-line text-xs space-y-1">
                <div className="flex justify-between text-ink-soft">
                  <span>Perkiraan Pelunasan:</span>
                  <span className="font-mono font-semibold text-ink">
                    <MoneyText amount={selectedBid.amount} />
                  </span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Uang Muka (DP):</span>
                  <span className="font-medium text-ink-soft">Tidak ada (Rp0)</span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-2xs text-ink-soft italic">
            * Nominal di atas merupakan angka perkiraan. Nominal final akan diterbitkan secara resmi
            oleh kontrak sistem.
          </p>
        </div>

        {/* Info Persetujuan */}
        <div className="flex items-start gap-2.5 p-3 rounded-field bg-paper-sunken border border-line text-xs text-ink-soft">
          <ShieldCheck className="w-4 h-4 text-signal-accent shrink-0 mt-0.5" />
          <span>
            Dengan mengonfirmasi, kontrak otomatis dibuat dan Anda langsung tercatat menyetujui.
            Vendor akan menerima notifikasi untuk menyetujui kontrak agar pekerjaan dapat dimulai.
          </span>
        </div>

        {/* Aksi */}
        <div className="flex justify-end items-center gap-3 pt-2 border-t border-line">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            disabled={awardMutation.isPending}
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={awardMutation.isPending}
          >
            Pilih & Buat Kontrak
          </Button>
        </div>
      </form>
    </Modal>
  )
}
