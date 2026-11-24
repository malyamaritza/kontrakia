import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { usePlaceBid, useJobBids } from '@/features/bids/hooks'
import { useMe } from '@/features/auth/hooks'
import { useCountdown } from '@/hooks/useCountdown'
import { getBidHints } from '@/lib/validators/bid'
import { formatRupiah } from '@/lib/format'
import { applyFieldErrors } from '@/lib/errors'
import { Button } from '@/components/ui/Button'
import { MoneyInput } from '@/components/ui/MoneyInput'
import { Textarea } from '@/components/ui/Textarea'
import { FormField } from '@/components/ui/FormField'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { DateText } from '@/components/shared/DateText'
import { MoneyText } from '@/components/shared/MoneyText'
import { toast } from 'sonner'
import { Send, CheckCircle2, AlertTriangle, Clock } from 'lucide-react'
import type { Job } from '@/types/api'

export interface BidPanelProps {
  job: Job
}

const bidSchema = z.object({
  amount: z.coerce
    .number({ message: 'Nominal penawaran wajib diisi.' })
    .min(1, 'Nominal penawaran harus lebih dari Rp0.'),
  message: z.string().max(300, 'Pesan maksimal 300 karakter.').optional(),
})

type BidFormData = z.infer<typeof bidSchema>

export function BidPanel({ job }: BidPanelProps) {
  const { data: user } = useMe()
  const isVendor = user?.role === 'vendor'
  const isOwner = user?.role === 'requester' && user.id === job.requester_id

  const { data: bids } = useJobBids(job.id, isVendor)
  const placeBidMutation = usePlaceBid()
  const [serverError, setServerError] = useState<string | null>(null)
  const countdown = useCountdown(job.ends_at)

  const { lower, upper } = getBidHints({
    price_floor: job.price_floor,
    budget_max: job.budget_max,
    current_lowest_amount: job.current_lowest_amount,
  })

  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<BidFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(bidSchema) as any,
  })

  // Find vendor's latest bid
  const myBids = bids?.filter((b) => b.vendor_id === user?.id) || []
  const myLatestBid = myBids[0]
  const isLeading =
    myLatestBid &&
    job.current_lowest_amount !== null &&
    job.current_lowest_amount !== undefined &&
    myLatestBid.amount === job.current_lowest_amount &&
    myLatestBid.status === 'valid'

  const isAuctionClosed = job.status !== 'open' || countdown.isExpired

  const onSubmit = async (data: BidFormData) => {
    setServerError(null)

    // Pre-validation hint check
    if (upper !== null && data.amount > upper) {
      setError('amount', {
        message:
          job.current_lowest_amount !== null && job.current_lowest_amount !== undefined
            ? `Penawaran harus lebih rendah dari harga terendah saat ini (${formatRupiah(job.current_lowest_amount)}).`
            : `Penawaran tidak boleh melebihi anggaran maksimal (${formatRupiah(upper)}).`,
      })
      return
    }

    if (lower !== null && data.amount < lower) {
      setError('amount', {
        message: `Penawaran tidak boleh kurang dari harga batas bawah (${formatRupiah(lower)}).`,
      })
      return
    }

    try {
      await placeBidMutation.mutateAsync({
        jobId: job.id,
        amount: data.amount,
        message: data.message,
      })
      toast.success('Penawaran Anda berhasil diajukan!')
      reset({ amount: undefined, message: '' })
    } catch (err) {
      applyFieldErrors(err, setError)
      const errorMsg = (err as Error)?.message || 'Gagal mengajukan penawaran.'
      setServerError(errorMsg)
      toast.error(errorMsg)
    }
  }

  // 1. Requester cannot see or submit bid
  if (isOwner) {
    return (
      <Card className="p-6 space-y-3 bg-surface border border-line">
        <h3 className="font-display font-bold text-base text-ink">Kelola Penawaran</h3>
        <p className="text-sm text-ink-soft">
          Anda adalah pemilik pekerjaan ini. Sebagai Pencari Jasa, Anda tidak dapat mengajukan penawaran harga ke pekerjaan sendiri.
        </p>
        <div className="p-3 bg-paper rounded-field text-xs text-ink-soft">
          Total penawaran yang masuk saat ini: <strong>{job.bids_count || 0} penawaran</strong>
        </div>
      </Card>
    )
  }

  // 2. Guest user prompt
  if (!user) {
    return (
      <Card className="p-6 space-y-4 bg-surface border border-line">
        <h3 className="font-display font-bold text-base text-ink">Ajukan Penawaran</h3>
        <p className="text-sm text-ink-soft">
          Masuk sebagai akun Vendor untuk mengajukan penawaran harga pada lelang pekerjaan ini.
        </p>
        <div className="space-y-2">
          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => (window.location.href = `/login?redirect=/jobs/${job.id}`)}
          >
            Masuk untuk Menawar
          </Button>
          <Button
            variant="secondary"
            size="md"
            className="w-full"
            onClick={() => (window.location.href = '/register')}
          >
            Daftar Akun Vendor
          </Button>
        </div>
      </Card>
    )
  }

  // 3. Logged in as other requester
  if (user.role === 'requester') {
    return (
      <Card className="p-6 space-y-3 bg-surface border border-line">
        <h3 className="font-display font-bold text-base text-ink">Informasi Lelang</h3>
        <p className="text-sm text-ink-soft">
          Anda saat ini masuk sebagai akun <strong>Pencari Jasa</strong>. Hanya akun dengan peran <strong>Vendor</strong> yang dapat mengajukan penawaran harga.
        </p>
      </Card>
    )
  }

  // 4. Closed Auction State
  if (isAuctionClosed) {
    return (
      <Card className="p-6 space-y-4 bg-surface border border-line">
        <div className="flex items-center gap-2 text-warning-fg">
          <Clock className="w-5 h-5" />
          <h3 className="font-display font-bold text-base text-ink">Lelang Telah Ditutup</h3>
        </div>
        <p className="text-sm text-ink-soft">
          Masa penawaran untuk pekerjaan ini telah berakhir atau lelang telah selesai. Tidak lagi menerima penawaran baru.
        </p>
        {myLatestBid && (
          <div className="p-4 bg-paper rounded-field space-y-2 text-xs">
            <span className="font-semibold text-ink">Riwayat Penawaran Terakhir Anda:</span>
            <div className="flex justify-between items-center">
              <span className="font-bold text-base font-mono text-ink">
                <MoneyText amount={myLatestBid.amount} />
              </span>
              <StatusBadge status={myLatestBid.status} domain="bid" />
            </div>
          </div>
        )}
      </Card>
    )
  }

  // 5. Vendor Open Auction - BidPanel Form & Status
  return (
    <Card className="p-6 space-y-6 bg-surface border border-line shadow-xs">
      <div>
        <h3 className="font-display font-bold text-lg text-ink">Ajukan Penawaran Anda</h3>
        <p className="text-xs text-ink-soft mt-1">
          Harga yang diajukan bersifat mengikat dan dapat diperbarui sebelum batas lelang berakhir.
        </p>
      </div>

      {/* Vendor's existing bid status */}
      {myLatestBid && (
        <div
          className={`p-4 rounded-field border text-xs space-y-1.5 ${
            isLeading
              ? 'bg-success-bg/40 border-success-fg/30 text-success-fg'
              : 'bg-warning-bg/40 border-warning-fg/30 text-warning-fg'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold flex items-center gap-1.5">
              {isLeading ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Posisi Anda: Terendah (Memimpin)</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Posisi Anda: Terlampaui</span>
                </>
              )}
            </span>
            <StatusBadge status={myLatestBid.status} domain="bid" />
          </div>
          <div className="flex items-baseline justify-between pt-1 text-ink">
            <span>Penawaran Anda:</span>
            <span className="font-mono font-bold text-sm">
              <MoneyText amount={myLatestBid.amount} />
            </span>
          </div>
          <p className="text-[11px] text-ink-soft">
            Diajukan pada <DateText value={myLatestBid.submitted_at} type="datetime" />
          </p>
        </div>
      )}

      {/* Form Bid */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {serverError && (
          <div className="p-3 bg-danger-bg/40 border border-danger-fg/30 text-danger-fg text-xs rounded-field">
            {serverError}
          </div>
        )}

        <FormField
          label="Nominal Penawaran"
          hint={
            upper !== null
              ? `Harus lebih murah dari ${formatRupiah(upper + 1)}${
                  lower ? ` dan minimal ${formatRupiah(lower)}` : ''
                }`
              : lower
              ? `Minimal ${formatRupiah(lower)}`
              : 'Masukkan nominal penawaran harga Anda'
          }
          error={errors.amount?.message}
          required
        >
          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <MoneyInput
                value={field.value}
                onChange={field.onChange}
                placeholder="0"
                isError={!!errors.amount}
              />
            )}
          />
        </FormField>

        <FormField
          label="Pesan Tambahan (Opsional)"
          hint="Maksimal 300 karakter. Keterangan teknis atau penawaran khusus."
          error={errors.message?.message}
        >
          <Textarea
            rows={3}
            placeholder="Contoh: Harga sudah termasuk biaya antar dan kemasan rapi..."
            {...register('message')}
            isError={!!errors.message}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full flex items-center justify-center gap-2"
          isLoading={placeBidMutation.isPending}
        >
          <Send className="w-4 h-4" />
          <span>Kirim Penawaran</span>
        </Button>
      </form>
    </Card>
  )
}
