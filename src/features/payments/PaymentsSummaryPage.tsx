import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContracts } from '@/features/contracts/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { UrgencyChip } from '@/components/shared/UrgencyChip'
import { getUrgency } from '@/lib/priority'
import { MoneyText } from '@/components/shared/MoneyText'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { getSchemeLabel, getStageLabel } from '@/lib/payment'
import type { Role } from '@/types/api'
import { CreditCard, ArrowRight, ShieldCheck, Banknote, CheckCircle2 } from 'lucide-react'

interface PaymentsSummaryPageProps {
  role: Role
}

export function PaymentsSummaryPage({ role }: PaymentsSummaryPageProps) {
  const [now] = useState(() => Date.now())
  const { data, isLoading, isError, refetch } = useContracts()

  const counterpartLabel = role === 'requester' ? 'Vendor Pelaksana' : 'Pencari Jasa'
  const detailBasePath = role === 'requester' ? '/requester/contracts' : '/vendor/contracts'

  const contracts = data?.data || []

  // Calculate overall metrics
  const totalContractValue = contracts.reduce((sum, c) => sum + c.total_price, 0)
  const totalConfirmed = contracts.reduce(
    (sum, c) => sum + (c.payments_summary?.confirmed_total || 0),
    0
  )
  const totalOutstanding = contracts.reduce(
    (sum, c) => sum + (c.payments_summary?.outstanding || 0),
    0
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title={role === 'requester' ? 'Ringkasan Pembayaran Jasa' : 'Penerimaan Pembayaran'}
        description={
          role === 'requester'
            ? 'Pantau riwayat pencatatan transfer bank manual, sisa tagihan, dan bukti transfer ke vendor.'
            : 'Pantau penerimaan pembayaran dari Pencari Jasa untuk seluruh kontrak yang Anda kerjakan.'
        }
      />

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-line bg-paper">
          <div className="flex items-center justify-between text-ink-soft mb-1">
            <span className="text-2xs font-bold uppercase tracking-wider">Total Nilai Kontrak</span>
            <Banknote className="w-4 h-4 text-brand-600" />
          </div>
          <span className="font-mono font-bold text-xl text-ink">
            <MoneyText amount={totalContractValue} />
          </span>
          <p className="text-2xs text-ink-soft mt-1">Dari {contracts.length} kontrak kerja sama</p>
        </Card>

        <Card className="p-5 border-emerald-200 bg-emerald-50/30">
          <div className="flex items-center justify-between text-emerald-800 mb-1">
            <span className="text-2xs font-bold uppercase tracking-wider">Terkonfirmasi Lunas</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="font-mono font-bold text-xl text-emerald-700">
            <MoneyText amount={totalConfirmed} />
          </span>
          <p className="text-2xs text-emerald-700 mt-1">Dana telah terverifikasi oleh vendor</p>
        </Card>

        <Card className="p-5 border-amber-200 bg-amber-50/30">
          <div className="flex items-center justify-between text-amber-800 mb-1">
            <span className="text-2xs font-bold uppercase tracking-wider">Sisa Tagihan Berjalan</span>
            <CreditCard className="w-4 h-4 text-amber-600" />
          </div>
          <span className="font-mono font-bold text-xl text-amber-700">
            <MoneyText amount={totalOutstanding} />
          </span>
          <p className="text-2xs text-amber-700 mt-1">Belum jatuh tempo / menunggu pembayaran</p>
        </Card>
      </div>

      {/* Pengingat Manual */}
      <div className="p-3.5 bg-paper-sunken border border-line rounded-card text-xs text-ink-soft flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
        <span>
          <strong>Catatan Pembayaran Mandiri:</strong> Seluruh transaksi dilakukan melalui transfer
          langsung antar rekening di luar sistem. Untuk mencatat pembayaran atau mengonfirmasi
          penerimaan dana, buka halaman detail masing-masing kontrak terkait.
        </span>
      </div>

      {/* Tabel / Kartu Daftar Pembayaran per Kontrak */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Ringkasan Pembayaran"
          action={{ label: 'Coba Lagi', onClick: () => void refetch() }}
        />
      ) : contracts.length === 0 ? (
        <EmptyState
          title="Belum Ada Pembayaran"
          description="Belum ada kontrak kerja sama aktif yang memiliki jadwal pembayaran."
        />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {contracts.map((contract) => {
              const counterpart = role === 'requester' ? contract.vendor : contract.requester
              const summary = contract.payments_summary
              const confirmedTotal = summary?.confirmed_total || 0
              const outstanding = summary?.outstanding || 0
              const isSettled = outstanding === 0 && confirmedTotal > 0

              let nextStageLabel = 'Semua Lunas'
              if (!isSettled) {
                if (summary?.next_payment_stage === 'dp') {
                  nextStageLabel = `Menunggu Uang Muka (${getStageLabel('dp', contract)})`
                } else if (summary?.next_payment_stage === 'final') {
                  nextStageLabel = `Menunggu Pelunasan Akhir (${getStageLabel('final', contract)})`
                } else if (summary?.next_payment_stage === 'full') {
                  nextStageLabel = 'Menunggu Pelunasan Penuh'
                } else {
                  nextStageLabel = 'Menunggu Penyelesaian Pekerjaan'
                }
              }

              return (
                <Card
                  key={contract.id}
                  className="p-5 border-line bg-paper hover:border-line-strong transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs font-bold text-ink-soft bg-paper-sunken px-2 py-0.5 rounded">
                          Kontrak #{contract.id}
                        </span>
                        <StatusBadge status={contract.status} domain="contract" />
                        {!isSettled && (
                          <UrgencyChip
                            urgency={getUrgency(
                              {
                                id: String(contract.id),
                                kind: 'record_payment',
                                title: contract.job?.title || '',
                                due_at: contract.deadline,
                                since: contract.created_at,
                                href: '',
                              },
                              now
                            )}
                          />
                        )}
                        <span className="text-2xs font-semibold px-2 py-0.5 rounded bg-brand-50 text-brand-700">
                          {getSchemeLabel(contract)}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-base text-ink">
                        {contract.job?.title || `Pekerjaan #${contract.job_id}`}
                      </h3>

                      <p className="text-xs text-ink-soft">
                        {counterpartLabel}:{' '}
                        <strong className="text-ink">
                          {counterpart?.display_name || 'Tidak diketahui'}
                        </strong>
                      </p>

                      <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs border-t border-line">
                        <div>
                          <span className="text-2xs text-ink-soft block font-semibold">
                            Total Kontrak
                          </span>
                          <span className="font-mono font-bold text-ink">
                            <MoneyText amount={contract.total_price} />
                          </span>
                        </div>
                        <div>
                          <span className="text-2xs text-ink-soft block font-semibold">
                            Terkonfirmasi
                          </span>
                          <span className="font-mono font-bold text-emerald-700">
                            <MoneyText amount={confirmedTotal} />
                          </span>
                        </div>
                        <div>
                          <span className="text-2xs text-ink-soft block font-semibold">
                            Sisa Tagihan
                          </span>
                          <span className="font-mono font-bold text-amber-700">
                            <MoneyText amount={outstanding} />
                          </span>
                        </div>
                        <div>
                          <span className="text-2xs text-ink-soft block font-semibold">
                            Tahap Berikutnya
                          </span>
                          <span className="font-medium text-ink text-2xs truncate block">
                            {nextStageLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center md:self-center">
                      <Link to={`${detailBasePath}/${contract.id}`}>
                        <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
                          <span>Buka Kontrak</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
