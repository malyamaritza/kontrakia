import { Link } from 'react-router-dom';
import { useMe } from '@/features/auth/hooks';
import { useVendorDashboard } from '@/features/dashboard/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { ModuleTile } from '@/components/shared/ModuleTile';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { MoneyText } from '@/components/shared/MoneyText';
import { NeedsActionList } from '@/features/dashboard/NeedsActionList';
import { PriceGapBar } from '@/features/dashboard/PriceGapBar';
import { Search } from 'lucide-react';

export function VendorDashboardPage() {
  const { data: user } = useMe();
  const { data: dashboard, isLoading, isError, refetch } = useVendorDashboard();

  if (isLoading) {
    return (
      <div className="space-y-8" aria-busy="true" aria-label="Memuat dashboard">
        <div className="space-y-2 pb-6 border-b border-line">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80" />
        </div>
        <Skeleton className="h-36 w-full rounded-card" />
        <Skeleton className="h-48 w-full rounded-card" />
        <Skeleton className="h-44 w-full rounded-card" />
      </div>
    );
  }

  if (isError || !dashboard) {
    return (
      <ErrorState
        title="Gagal memuat dashboard"
        description="Terjadi kendala saat mengambil ringkasan ruang Vendor."
        action={{ label: 'Coba lagi', onClick: () => void refetch() }}
      />
    );
  }

  const displayName = user?.profile.display_name || user?.name || 'Vendor';
  const needsActionItems = dashboard.needs_action ?? [];
  const activeContracts = dashboard.active_contracts ?? [];
  const leadingBids = dashboard.leading_bids ?? [];

  const outbidCount = leadingBids.filter((b) => !b.is_lowest).length;
  const paymentPendingItems = needsActionItems.filter(
    (item) => item.kind === 'confirm_payment',
  );

  const summaryParts: string[] = [];
  if (outbidCount > 0) summaryParts.push(`${outbidCount} lelang Anda terlampaui`);
  if (paymentPendingItems.length > 0) {
    summaryParts.push(`${paymentPendingItems.length} pembayaran menunggu konfirmasi`);
  }
  const summaryText =
    summaryParts.length > 0
      ? `${summaryParts.join(', ')}.`
      : needsActionItems.length > 0
        ? `Ada ${needsActionItems.length} hal yang perlu Anda kerjakan hari ini.`
        : 'Temukan pekerjaan terbuka dan pantau posisi penawaran Anda.';

  return (
    <div className="space-y-9">
      <PageHeader
        title={`Halo, ${displayName}.`}
        description={summaryText}
        action={
          <Link to="/jobs" className="lg:hidden">
            <Button
              variant="primary"
              size="md"
              className="flex items-center gap-2 bg-accent border-transparent text-white hover:opacity-90"
            >
              <Search className="w-4 h-4" />
              <span>Cari pekerjaan</span>
            </Button>
          </Link>
        }
      />

      {/* 1. Perlu tindakan Anda */}
      <NeedsActionList items={needsActionItems} />

      {/* 2. Posisi tawaran saya (PriceGapBar: fokus lelang yang diikuti Vendor) */}
      <section className="space-y-3" aria-label="Posisi tawaran saya">
        <SectionHeader
          module="bids"
          title="Posisi tawaran saya"
          description="Selisih harga penawaran Anda terhadap harga terendah saat ini."
          viewAllTo="/vendor/bids"
          viewAllLabel="Semua penawaran"
        />
        <PriceGapBar bids={leadingBids} />
      </section>

      {/* 3. Kontrak berjalan & Pembayaran menunggu */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-3" aria-label="Kontrak berjalan">
          <SectionHeader
            module="contracts"
            title={`Kontrak berjalan (${activeContracts.length})`}
            viewAllTo="/vendor/contracts"
            viewAllLabel="Lihat semua"
          />

          {activeContracts.length === 0 ? (
            <div className="rounded-card border border-line bg-surface p-6">
              <EmptyState
                title="Belum ada kontrak aktif"
                description="Menangkan lelang untuk memulai pengerjaan proyek dan menerima pembayaran."
              />
            </div>
          ) : (
            <div className="rounded-card border border-line bg-surface divide-y divide-line">
              {activeContracts.map((contract) => (
                <div
                  key={contract.id}
                  className="p-4 flex items-center justify-between gap-4 min-h-[72px]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <ModuleTile module="contracts" size="sm" className="mt-0.5 shrink-0" />
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs text-ink-soft">#{contract.id}</span>
                        <StatusBadge status={contract.status} domain="contract" />
                      </div>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contract.job?.title || `Pekerjaan #${contract.job_id}`}
                      </p>
                      <p className="text-xs text-ink-soft">
                        Pencari Jasa:{' '}
                        <span className="font-medium text-ink">
                          {contract.requester?.display_name || 'Klien'}
                        </span>{' '}
                        ·{' '}
                        <strong className="font-display tabular-nums text-ink">
                          <MoneyText amount={contract.total_price} />
                        </strong>
                      </p>
                    </div>
                  </div>

                  <Link to={`/vendor/contracts/${contract.id}`} className="shrink-0">
                    <Button variant="secondary" size="sm">
                      Buka
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3" aria-label="Pembayaran menunggu">
          <SectionHeader
            module="payments"
            title="Pembayaran menunggu"
            viewAllTo="/vendor/payments"
            viewAllLabel="Lihat semua"
          />

          {paymentPendingItems.length === 0 ? (
            <div className="rounded-card border border-line bg-surface p-6">
              <EmptyState
                title="Tidak ada pembayaran menunggu"
                description="Pembayaran transfer manual yang perlu Anda konfirmasi akan muncul di sini."
              />
            </div>
          ) : (
            <div className="rounded-card border border-line bg-surface divide-y divide-line">
              {paymentPendingItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between gap-4 min-h-[72px]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <ModuleTile module="payments" size="sm" className="mt-0.5 shrink-0" />
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-semibold text-ink truncate">{item.title}</p>
                      {item.counterpart_name && (
                        <p className="text-xs text-ink-soft">Dari {item.counterpart_name}</p>
                      )}
                    </div>
                  </div>

                  <Link to={item.href} className="shrink-0">
                    <Button
                      variant="primary"
                      size="sm"
                      className="bg-accent border-transparent text-white hover:opacity-90"
                    >
                      Konfirmasi
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
