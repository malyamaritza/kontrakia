import { Card } from '@/components/ui/Card'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { Badge } from '@/components/ui/Badge'
import { getSchemeLabel, getStageLabel } from '@/lib/payment'
import type { Contract } from '@/types/api'
import { Building2, User, Phone, MapPin, Calendar, FileText, Banknote } from 'lucide-react'

interface ContractSummaryProps {
  contract: Contract
}

export function ContractSummary({ contract }: ContractSummaryProps) {
  const snapshot = contract.scope_snapshot

  return (
    <div className="space-y-6">
      {/* Kartu Pihak-Pihak yang Terlibat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pencari Jasa */}
        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-line pb-2">
            <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft">
              Pihak Pertama (Pencari Jasa)
            </span>
            <Badge tone="neutral">
              {contract.requester?.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'}
            </Badge>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              {contract.requester?.entity_type === 'business' ? (
                <Building2 className="w-4 h-4 text-brand-600 shrink-0" />
              ) : (
                <User className="w-4 h-4 text-brand-600 shrink-0" />
              )}
              <span className="font-bold text-sm text-ink">
                {contract.requester?.display_name || 'Pencari Jasa'}
              </span>
            </div>

            {contract.requester?.phone && (
              <div className="flex items-center gap-2 text-ink-soft">
                <Phone className="w-3.5 h-3.5 text-ink-soft shrink-0" />
                <span className="font-mono">{contract.requester.phone}</span>
              </div>
            )}

            {contract.requester?.location && (
              <div className="flex items-center gap-2 text-ink-soft">
                <MapPin className="w-3.5 h-3.5 text-ink-soft shrink-0" />
                <span>{contract.requester.location}</span>
              </div>
            )}
          </div>
        </Card>

        {/* Vendor */}
        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-line pb-2">
            <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft">
              Pihak Kedua (Vendor Pelaksana)
            </span>
            <Badge tone="neutral">
              {contract.vendor?.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'}
            </Badge>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              {contract.vendor?.entity_type === 'business' ? (
                <Building2 className="w-4 h-4 text-brand-600 shrink-0" />
              ) : (
                <User className="w-4 h-4 text-brand-600 shrink-0" />
              )}
              <span className="font-bold text-sm text-ink">
                {contract.vendor?.display_name || 'Vendor Pelaksana'}
              </span>
            </div>

            {contract.vendor?.phone && (
              <div className="flex items-center gap-2 text-ink-soft">
                <Phone className="w-3.5 h-3.5 text-ink-soft shrink-0" />
                <span className="font-mono">{contract.vendor.phone}</span>
              </div>
            )}

            {contract.vendor?.location && (
              <div className="flex items-center gap-2 text-ink-soft">
                <MapPin className="w-3.5 h-3.5 text-ink-soft shrink-0" />
                <span>{contract.vendor.location}</span>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Rincian Kesepakatan & Ruang Lingkup */}
      <Card className="p-6 space-y-5">
        <div className="border-b border-line pb-3">
          <h3 className="font-display font-bold text-base text-ink flex items-center gap-2">
            <FileText className="w-4 h-4 text-brand-600" />
            <span>Spesifikasi & Ruang Lingkup Pekerjaan</span>
          </h3>
          <p className="text-xs text-ink-soft mt-0.5">
            Snapshot ruang lingkup resmi yang disepakati saat penunjukan pemenang lelang.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block mb-1">
              Judul Pekerjaan
            </span>
            <p className="font-semibold text-sm text-ink">
              {snapshot?.title || contract.job?.title || 'Pekerjaan'}
            </p>
          </div>

          {snapshot?.description && (
            <div>
              <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block mb-1">
                Deskripsi Pekerjaan
              </span>
              <p className="text-xs text-ink-soft whitespace-pre-line leading-relaxed bg-paper-sunken p-3 rounded-field border border-line">
                {snapshot.description}
              </p>
            </div>
          )}

          {snapshot?.scope_of_work && (
            <div>
              <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block mb-1">
                Ruang Lingkup Kesepakatan
              </span>
              <p className="text-xs text-ink-soft whitespace-pre-line leading-relaxed bg-paper-sunken p-3 rounded-field border border-line">
                {snapshot.scope_of_work}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-line text-xs">
            <div>
              <span className="text-2xs font-semibold text-ink-soft block">Jumlah Kebutuhan</span>
              <p className="font-semibold text-ink">
                {snapshot?.quantity ? `${snapshot.quantity} unit/paket` : 'Sesuai kesepakatan'}
              </p>
            </div>
            <div>
              <span className="text-2xs font-semibold text-ink-soft block">Lokasi Pelaksanaan</span>
              <p className="font-semibold text-ink">
                {snapshot?.location || contract.job?.location || 'Indonesia'}
              </p>
            </div>
            <div>
              <span className="text-2xs font-semibold text-ink-soft block">Tenggat Selesai</span>
              <p className="font-semibold text-ink flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-ink-soft" />
                <DateText value={contract.deadline} type="date" />
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Nilai Kontrak & Skema Pembayaran */}
      <Card className="p-6 space-y-4">
        <div className="border-b border-line pb-3">
          <h3 className="font-display font-bold text-base text-ink flex items-center gap-2">
            <Banknote className="w-4 h-4 text-brand-600" />
            <span>Nilai Kontrak & Ketentuan Pembayaran</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-card bg-brand-50/40 border border-brand-200">
            <span className="text-2xs font-bold uppercase tracking-wider text-brand-800 block">
              Total Nilai Kontrak
            </span>
            <span className="font-mono font-extrabold text-xl text-brand-700 block mt-1">
              <MoneyText amount={contract.total_price} />
            </span>
          </div>

          <div className="p-4 rounded-card bg-paper-sunken border border-line">
            <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block">
              Skema Pembayaran
            </span>
            <span className="font-semibold text-sm text-ink block mt-1">
              {getSchemeLabel(contract)}
            </span>
          </div>

          <div className="p-4 rounded-card bg-paper-sunken border border-line text-xs space-y-1">
            <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block">
              Rincian Tahapan
            </span>
            {contract.payment_scheme !== 'full_after_completion' ? (
              <>
                <div className="flex justify-between text-ink-soft">
                  <span>{getStageLabel('dp', contract)}:</span>
                  <span className="font-mono font-semibold text-ink">
                    <MoneyText amount={contract.dp_amount} />
                  </span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>{getStageLabel('final', contract)}:</span>
                  <span className="font-mono font-semibold text-ink">
                    <MoneyText amount={contract.final_amount} />
                  </span>
                </div>
              </>
            ) : (
              <div className="flex justify-between text-ink-soft">
                <span>Pelunasan 100%:</span>
                <span className="font-mono font-semibold text-ink">
                  <MoneyText amount={contract.total_price} />
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
