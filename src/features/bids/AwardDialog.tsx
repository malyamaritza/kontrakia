import { useState, useId } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { MoneyText } from '@/components/shared/MoneyText'
import { TypedConfirmDialog } from '@/components/shared/TypedConfirmDialog'
import { calcDpAmounts, isValidDpPercent, getSchemeLabel } from '@/lib/payment'
import { MIN_DP_PERCENT, MAX_DP_PERCENT, DEFAULT_DP_PERCENT } from '@/config/constants'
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

  const [paymentScheme, setPaymentScheme] = useState<PaymentScheme>('dp_percentage')
  const [dpPercent, setDpPercent] = useState<number | string>(DEFAULT_DP_PERCENT)
  const [dpPercentError, setDpPercentError] = useState<string | null>(null)
  const [skipReason, setSkipReason] = useState('')
  const [reasonError, setReasonError] = useState<string | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (!selectedBid) return null

  const isNotLowest =
    lowestBidAmount !== null && selectedBid.amount > lowestBidAmount

  const numericDpPercent = Number(dpPercent)
  const hasValidPercent = isValidDpPercent(numericDpPercent)
  const { dpAmount: dpEstimate, finalAmount: finalEstimate } = hasValidPercent
    ? calcDpAmounts(selectedBid.amount, numericDpPercent)
    : { dpAmount: 0, finalAmount: 0 }

  const handleStepOneSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (isNotLowest && skipReason.trim().length < 10) {
      setReasonError('Alasan memilih bukan penawaran terendah wajib diisi minimal 10 karakter.')
      return
    }
    setReasonError(null)

    if (paymentScheme === 'dp_percentage') {
      if (!isValidDpPercent(numericDpPercent)) {
        setDpPercentError('Persentase DP harus bilangan bulat antara 10 dan 90.')
        return
      }
    }
    setDpPercentError(null)
    setConfirmOpen(true)
  }

  const handleConfirmAward = async () => {
    try {
      const contract = await awardMutation.mutateAsync({
        jobId,
        body: {
          bid_id: selectedBid.id,
          payment_scheme: paymentScheme,
          dp_percent: paymentScheme === 'dp_percentage' ? numericDpPercent : undefined,
          skip_reason: isNotLowest ? skipReason.trim() : undefined,
        },
      })

      toast.success('Pemenang berhasil dipilih dan kontrak telah dibuat!')
      setConfirmOpen(false)
      onClose()
      navigate(`/requester/contracts/${contract.id}`)
    } catch (err: unknown) {
      const data = (
        err as {
          response?: {
            data?: {
              message?: string
              error_code?: string
              errors?: Record<string, string[]>
            }
          }
        }
      )?.response?.data

      if (data?.errors?.dp_percent?.[0]) {
        setDpPercentError(data.errors.dp_percent[0])
        setConfirmOpen(false)
      } else if (data?.error_code === 'DP_PERCENT_INVALID') {
        setDpPercentError(data.message || 'Persentase DP harus bilangan bulat antara 10 dan 90.')
        setConfirmOpen(false)
      }

      const msg = data?.message || 'Gagal memilih pemenang lelang.'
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
      <form onSubmit={handleStepOneSubmit} className="space-y-6 pt-2">
        {/* Ringkasan Bid Terpilih */}
        <div className="p-4 rounded-card bg-paper-sunken border border-line space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-soft">
              Vendor terpilih
            </span>
            <span className="text-xs font-medium text-ink-soft">
              {selectedBid.vendor?.location || 'Lokasi tidak dicantumkan'}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="font-display font-bold text-base text-ink">
                {selectedBid.vendor?.display_name || 'Vendor'}
              </p>
              <p className="text-xs text-ink-soft capitalize">
                Tipe: {selectedBid.vendor?.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-ink-soft block">Nilai penawaran</span>
              <span className="font-display font-bold text-lg text-ink tabular-nums">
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
            {/* Opsi DP Persentase Bebas */}
            <div
              onClick={() => setPaymentScheme('dp_percentage')}
              className={`p-4 rounded-card border cursor-pointer transition-all ${
                paymentScheme === 'dp_percentage'
                  ? 'border-accent bg-accent/5 ring-1 ring-accent/20'
                  : 'border-line hover:border-line-strong bg-paper'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-ink">Uang Muka (DP) & Pelunasan</span>
                {paymentScheme === 'dp_percentage' && (
                  <CheckCircle className="w-4 h-4 text-accent" />
                )}
              </div>
              <p className="text-xs text-ink-soft mb-3">
                Pembayaran dua tahap: DP di awal dan pelunasan setelah pekerjaan selesai &
                disetujui.
              </p>

              {paymentScheme === 'dp_percentage' && (
                <div className="mb-3 pt-3 border-t border-line space-y-2" onClick={(e) => e.stopPropagation()}>
                  <label className="block text-xs font-semibold text-ink">
                    Tentukan Persentase DP ({MIN_DP_PERCENT}% – {MAX_DP_PERCENT}%):
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <input
                        type="number"
                        min={MIN_DP_PERCENT}
                        max={MAX_DP_PERCENT}
                        step={1}
                        value={dpPercent}
                        onChange={(e) => {
                          setDpPercent(e.target.value)
                          setDpPercentError(null)
                        }}
                        className={`w-full text-xs p-2 pr-7 rounded-field border bg-paper text-ink font-mono focus:outline-none focus:ring-2 ${
                          dpPercentError
                            ? 'border-danger-fg focus:ring-danger-fg/20'
                            : 'border-line focus:ring-brand-500/30'
                        }`}
                        placeholder="50"
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-soft">
                        %
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {[30, 50, 70].map((quickVal) => (
                        <button
                          key={quickVal}
                          type="button"
                          onClick={() => {
                            setDpPercent(quickVal)
                            setDpPercentError(null)
                          }}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-full border transition-colors ${
                            Number(dpPercent) === quickVal
                              ? 'bg-accent text-white border-accent'
                              : 'bg-paper text-ink-soft border-line hover:border-line-strong hover:text-ink'
                          }`}
                        >
                          {quickVal}%
                        </button>
                      ))}
                    </div>
                  </div>
                  {dpPercentError && (
                    <p className="text-xs text-danger-fg font-medium">{dpPercentError}</p>
                  )}
                </div>
              )}

              <div className="pt-2 border-t border-line text-xs space-y-1">
                <div className="flex justify-between text-ink-soft">
                  <span>
                    Perkiraan DP {hasValidPercent ? `(${numericDpPercent}%)` : ''}:
                  </span>
                  <span className="font-mono font-semibold text-ink">
                    {hasValidPercent ? <MoneyText amount={dpEstimate} /> : '-'}
                  </span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>
                    Perkiraan Pelunasan {hasValidPercent ? `(${100 - numericDpPercent}%)` : ''}:
                  </span>
                  <span className="font-mono font-semibold text-ink">
                    {hasValidPercent ? <MoneyText amount={finalEstimate} /> : '-'}
                  </span>
                </div>
              </div>
            </div>

            {/* Opsi Pelunasan 100% */}
            <div
              onClick={() => setPaymentScheme('full_after_completion')}
              className={`p-4 rounded-card border cursor-pointer transition-all ${
                paymentScheme === 'full_after_completion'
                  ? 'border-accent bg-accent/5 ring-1 ring-accent/20'
                  : 'border-line hover:border-line-strong bg-paper'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-ink">Pelunasan Penuh (100%)</span>
                {paymentScheme === 'full_after_completion' && (
                  <CheckCircle className="w-4 h-4 text-accent" />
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
            Lanjutkan
          </Button>
        </div>
      </form>

      <TypedConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actionKey="award_vendor"
        title="Terima vendor ini?"
        summary={
          <div className="space-y-1">
            <p>
              <span className="text-ink-soft">Vendor:</span>{' '}
              <strong>
                {selectedBid.vendor?.display_name || 'Vendor'} (
                {selectedBid.vendor?.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'})
              </strong>
            </p>
            <p>
              <span className="text-ink-soft">Nilai:</span>{' '}
              <strong className="font-mono">
                <MoneyText amount={selectedBid.amount} />
              </strong>
            </p>
            <p>
              <span className="text-ink-soft">Skema:</span>{' '}
              <strong>
                {getSchemeLabel({
                  payment_scheme: paymentScheme,
                  dp_percent: paymentScheme === 'dp_percentage' ? numericDpPercent : null,
                })}
              </strong>
            </p>
          </div>
        }
        consequences={[
          'Kontrak dibuat dan menunggu persetujuan Vendor.',
          'Isi kontrak tidak dapat diubah.',
        ]}
        confirmLabel="Terima vendor"
        onConfirm={handleConfirmAward}
        isPending={awardMutation.isPending}
      />
    </Modal>
  )
}
