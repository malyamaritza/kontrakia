import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContracts } from '@/features/contracts/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { RichRow } from '@/components/shared/RichRow';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { UrgencyChip } from '@/components/shared/UrgencyChip';
import { ImportanceMark } from '@/components/shared/ImportanceMark';
import { getUrgency } from '@/lib/priority';
import { MoneyText } from '@/components/shared/MoneyText';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import { getSchemeLabel, getStageLabel } from '@/lib/payment';
import type { Role } from '@/types/api';
import { ShieldCheck } from 'lucide-react';

interface PaymentsSummaryPageProps {
  role: Role;
}

const PAYMENT_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'pending', label: 'Belum lunas' },
  { id: 'settled', label: 'Lunas' },
];

export function PaymentsSummaryPage({ role }: PaymentsSummaryPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [now] = useState(() => Date.now());
  const { data, isLoading, isError, refetch } = useContracts();

  const counterpartLabel = role === 'requester' ? 'Vendor' : 'Pencari Jasa';
  const detailBasePath = role === 'requester' ? '/requester/contracts' : '/vendor/contracts';

  const contracts = data?.data || [];

  const isContractSettled = (c: (typeof contracts)[number]) => {
    const confirmed = c.payments_summary?.confirmed_total || 0;
    const outstanding = c.payments_summary?.outstanding || 0;
    return outstanding === 0 && confirmed > 0;
  };

  const pendingContracts = contracts.filter((c) => !isContractSettled(c));
  const settledContracts = contracts.filter((c) => isContractSettled(c));

  const visibleContracts =
    activeTab === 'pending'
      ? pendingContracts
      : activeTab === 'settled'
        ? settledContracts
        : contracts;

  const totalContractValue = contracts.reduce((sum, c) => sum + c.total_price, 0);
  const totalConfirmed = contracts.reduce(
    (sum, c) => sum + (c.payments_summary?.confirmed_total || 0),
    0,
  );
  const totalOutstanding = contracts.reduce(
    (sum, c) => sum + (c.payments_summary?.outstanding || 0),
    0,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        module="payments"
        title={role === 'requester' ? 'Pembayaran jasa' : 'Penerimaan pembayaran'}
        description={
          role === 'requester'
            ? 'Pantau pencatatan transfer manual, sisa tagihan, dan konfirmasi vendor.'
            : 'Pantau penerimaan pembayaran manual dari Pencari Jasa pada tiap kontrak.'
        }
      />

      <div className="rounded-card border border-line bg-surface grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
        <div className="p-5 space-y-1">
          <p className="text-xs font-semibold text-ink-soft">Total nilai kontrak</p>
          <p className="font-display text-2xl font-bold tabular-nums text-ink">
            <MoneyText amount={totalContractValue} />
          </p>
          <p className="text-xs text-ink-soft">Dari {contracts.length} kontrak kerja sama</p>
        </div>

        <div className="p-5 space-y-1">
          <p className="text-xs font-semibold text-ink-soft">Terkonfirmasi lunas</p>
          <p className="font-display text-2xl font-bold tabular-nums text-success-fg">
            <MoneyText amount={totalConfirmed} />
          </p>
          <p className="text-xs text-ink-soft">Dana terverifikasi oleh vendor</p>
        </div>

        <div className="p-5 space-y-1">
          <p className="text-xs font-semibold text-ink-soft">Sisa tagihan</p>
          <p className="font-display text-2xl font-bold tabular-nums text-warning-fg">
            <MoneyText amount={totalOutstanding} />
          </p>
          <p className="text-xs text-ink-soft">Menunggu transfer atau konfirmasi</p>
        </div>
      </div>

      <div className="rounded-card border border-line bg-surface px-4 py-3 text-xs text-ink-soft flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-accent-fg shrink-0 mt-0.5" />
        <span>
          <strong className="text-ink">Pembayaran manual di luar aplikasi:</strong> transfer
          dilakukan langsung antar rekening, lalu catat bukti atau konfirmasi pada detail kontrak
          terkait.
        </span>
      </div>

      <Tabs
        activeId={activeTab}
        onChange={setActiveTab}
        items={PAYMENT_TABS.map((t) => ({
          id: t.id,
          label: t.label,
          count: !isLoading
            ? t.id === 'all'
              ? contracts.length
              : t.id === 'pending'
                ? pendingContracts.length
                : settledContracts.length
            : undefined,
        }))}
      />

      {isLoading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Memuat pembayaran">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-card" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal memuat ringkasan pembayaran"
          action={{ label: 'Coba lagi', onClick: () => void refetch() }}
        />
      ) : visibleContracts.length === 0 ? (
        <EmptyState
          title="Belum ada jadwal pembayaran pada tahap ini"
          description="Kontrak yang memiliki jadwal atau riwayat transfer manual akan tampil di sini."
        />
      ) : (
        <div className="space-y-3">
          {visibleContracts.map((contract) => {
            const counterpart = role === 'requester' ? contract.vendor : contract.requester;
            const summary = contract.payments_summary;
            const confirmedTotal = summary?.confirmed_total || 0;
            const outstanding = summary?.outstanding || 0;
            const isSettled = outstanding === 0 && confirmedTotal > 0;

            let nextStageLabel = 'Semua lunas';
            if (!isSettled) {
              if (summary?.next_payment_stage === 'dp') {
                nextStageLabel = `Menunggu ${getStageLabel('dp', contract)}`;
              } else if (summary?.next_payment_stage === 'final') {
                nextStageLabel = `Menunggu ${getStageLabel('final', contract)}`;
              } else if (summary?.next_payment_stage === 'full') {
                nextStageLabel = 'Menunggu pelunasan penuh';
              } else {
                nextStageLabel = 'Menunggu penyelesaian pekerjaan';
              }
            }

            const urgency = !isSettled
              ? getUrgency(
                  {
                    id: String(contract.id),
                    kind: 'record_payment',
                    title: contract.job?.title || '',
                    due_at: contract.deadline,
                    since: contract.created_at,
                    href: '',
                  },
                  now,
                )
              : null;

            return (
              <RichRow
                key={contract.id}
                module="payments"
                emphasize={!isSettled && outstanding > 0}
                title={contract.job?.title || `Pekerjaan #${contract.job_id}`}
                href={`${detailBasePath}/${contract.id}`}
                extra={<span className="font-mono text-xs text-ink-soft">#{contract.id}</span>}
                meta={
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>
                      {counterpartLabel}:{' '}
                      <span className="font-medium text-ink">
                        {counterpart?.display_name || 'Tidak diketahui'}
                      </span>
                    </span>
                    <span>
                      · Terkonfirmasi{' '}
                      <strong className="font-display tabular-nums text-success-fg">
                        <MoneyText amount={confirmedTotal} />
                      </strong>
                    </span>
                    <span>
                      · Sisa{' '}
                      <strong className="font-display tabular-nums text-ink">
                        <MoneyText amount={outstanding} />
                      </strong>
                    </span>
                    <span>· {getSchemeLabel(contract)}</span>
                    <span>· {nextStageLabel}</span>
                    {!isSettled && <ImportanceMark importance="money" className="ml-1" />}
                  </div>
                }
                status={<StatusBadge status={contract.status} domain="contract" />}
                urgency={urgency ? <UrgencyChip urgency={urgency} /> : undefined}
                action={
                  <Link to={`${detailBasePath}/${contract.id}`}>
                    <Button
                      variant={!isSettled ? 'primary' : 'secondary'}
                      size="sm"
                      className={
                        !isSettled
                          ? 'bg-accent border-transparent text-white hover:opacity-90'
                          : ''
                      }
                    >
                      Buka kontrak
                    </Button>
                  </Link>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
