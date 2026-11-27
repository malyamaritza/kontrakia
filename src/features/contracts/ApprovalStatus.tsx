import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { DateText } from '@/components/shared/DateText'
import { MoneyText } from '@/components/shared/MoneyText'
import { TypedConfirmDialog } from '@/components/shared/TypedConfirmDialog'
import { getSchemeLabel } from '@/lib/payment'
import { useApproveContract } from '@/features/contracts/hooks'
import { getContractActions } from '@/features/contracts/permissions'
import { toast } from 'sonner'
import type { Contract, Role } from '@/types/api'
import { CheckCircle2, Clock, ShieldCheck, AlertCircle } from 'lucide-react'

interface ApprovalStatusProps {
  contract: Contract
  role: Role
}

export function ApprovalStatus({
  contract,
  role,
}: ApprovalStatusProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const approveMutation = useApproveContract()

  const actions = getContractActions(contract, role)

  const handleApprove = async () => {
    try {
      await approveMutation.mutateAsync(contract.id)
      setConfirmOpen(false)
      toast.success('Anda berhasil menyetujui kontrak kerja sama ini!')
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal menyetujui kontrak.'
      toast.error(msg)
    }
  }

  const requesterApproved = !!contract.requester_approved_at
  const vendorApproved = !!contract.vendor_approved_at

  return (
    <Card className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-ink">
            Status Persetujuan Kontrak
          </h3>
          <p className="text-xs text-ink-soft">
            Kontrak mengikat secara hukum platform setelah disetujui oleh Pencari Jasa dan Vendor.
          </p>
        </div>

        {actions.canApprove && (
          <Button
            variant="primary"
            size="md"
            className="flex items-center gap-1.5 self-start sm:self-auto bg-brand-600 hover:bg-brand-700 shadow-sm print:hidden"
            onClick={() => setConfirmOpen(true)}
            isLoading={approveMutation.isPending}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Setujui Kontrak Ini</span>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Pencari Jasa Approval */}
        <div
          className={`p-4 rounded-card border transition-all ${
            requesterApproved
              ? 'border-emerald-200 bg-emerald-50/40'
              : 'border-amber-200 bg-amber-50/30'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block">
                Pencari Jasa
              </span>
              <p className="font-display font-bold text-sm text-ink">
                {contract.requester?.display_name || 'Pencari Jasa'}
              </p>
              {contract.requester?.phone && (
                <p className="text-xs text-ink-soft">Telp: {contract.requester.phone}</p>
              )}
            </div>

            <div className="shrink-0">
              {requesterApproved ? (
                <div className="flex items-center gap-1 text-emerald-700 text-xs font-bold bg-emerald-100/80 px-2 py-1 rounded-full border border-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Disetujui</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-amber-700 text-xs font-bold bg-amber-100/80 px-2 py-1 rounded-full border border-amber-300">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Belum Menyetujui</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-line/60 text-2xs text-ink-soft">
            {requesterApproved ? (
              <span>
                Disetujui pada <DateText value={contract.requester_approved_at!} type="datetime" />
              </span>
            ) : (
              <span>Menunggu konfirmasi persetujuan dari Pencari Jasa</span>
            )}
          </div>
        </div>

        {/* Vendor Approval */}
        <div
          className={`p-4 rounded-card border transition-all ${
            vendorApproved
              ? 'border-emerald-200 bg-emerald-50/40'
              : 'border-amber-200 bg-amber-50/30'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block">
                Vendor Pelaksana
              </span>
              <p className="font-display font-bold text-sm text-ink">
                {contract.vendor?.display_name || 'Vendor'}
              </p>
              {contract.vendor?.phone && (
                <p className="text-xs text-ink-soft">Telp: {contract.vendor.phone}</p>
              )}
            </div>

            <div className="shrink-0">
              {vendorApproved ? (
                <div className="flex items-center gap-1 text-emerald-700 text-xs font-bold bg-emerald-100/80 px-2 py-1 rounded-full border border-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Disetujui</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-amber-700 text-xs font-bold bg-amber-100/80 px-2 py-1 rounded-full border border-amber-300">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Belum Menyetujui</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-line/60 text-2xs text-ink-soft">
            {vendorApproved ? (
              <span>
                Disetujui pada <DateText value={contract.vendor_approved_at!} type="datetime" />
              </span>
            ) : (
              <span>Menunggu konfirmasi persetujuan dari Vendor</span>
            )}
          </div>
        </div>
      </div>

      {contract.status === 'awaiting_approval' && (
        <div className="flex items-start gap-2.5 p-3 rounded-field bg-amber-50 border border-amber-200 text-xs text-amber-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <span>
            Kontrak aktif setelah kedua pihak menyetujui. Jika Vendor tidak menyetujui, buat
            permintaan pekerjaan baru.
          </span>
        </div>
      )}

      <TypedConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actionKey="approve_contract"
        title="Setujui Kontrak Kerja Sama?"
        summary={
          <div className="space-y-1">
            <p>
              <span className="text-ink-soft">
                {role === 'requester' ? 'Vendor:' : 'Pencari Jasa:'}
              </span>{' '}
              <strong>
                {role === 'requester'
                  ? contract.vendor?.display_name || 'Vendor'
                  : contract.requester?.display_name || 'Pencari Jasa'}
              </strong>
            </p>
            <p>
              <span className="text-ink-soft">Nilai Kontrak:</span>{' '}
              <strong className="font-mono">
                <MoneyText amount={contract.total_price} />
              </strong>
            </p>
            <p>
              <span className="text-ink-soft">Skema Pembayaran:</span>{' '}
              <strong>{getSchemeLabel(contract)}</strong>
            </p>
            <p>
              <span className="text-ink-soft">Tenggat:</span>{' '}
              <strong>
                <DateText value={contract.deadline} type="date" />
              </strong>
            </p>
          </div>
        }
        consequences={[
          'Anda menyatakan sepakat atas ruang lingkup, jadwal, dan skema pembayaran.',
          'Kontrak aktif seketika setelah kedua pihak menyetujui.',
        ]}
        confirmLabel="Setujui kontrak"
        onConfirm={handleApprove}
        isPending={approveMutation.isPending}
      />
    </Card>
  )
}
