import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useJob, usePublishJob, useCancelJob } from '@/features/jobs/hooks';
import { useContracts } from '@/features/contracts/hooks';
import { BidList } from '@/features/bids/BidList';
import { PageHeader } from '@/components/shared/PageHeader';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { SummaryPanel } from '@/components/shared/SummaryPanel';
import { StickyActionBar } from '@/components/shared/StickyActionBar';
import { NextStepBanner } from '@/components/shared/NextStepBanner';
import { Countdown } from '@/components/shared/Countdown';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { ReasonDialog } from '@/components/shared/ReasonDialog';
import { NotFoundState } from '@/components/shared/StateComponents';
import { getSchemeLabel } from '@/lib/payment';
import { toast } from 'sonner';
import { ArrowLeft, CheckCircle2, FileText } from 'lucide-react';

export function RequesterJobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = parseInt(id || '0', 10);
  const { data: job, isLoading, isError, refetch } = useJob(jobId);
  const { data: contractsData } = useContracts();

  const publishMutation = usePublishJob();
  const cancelMutation = useCancelJob();

  const [confirmPublishOpen, setConfirmPublishOpen] = useState(false);
  const [reasonCancelOpen, setReasonCancelOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Memuat detail pekerjaan">
        <Skeleton className="h-12 w-2/3" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Skeleton className="lg:col-span-8 h-96 rounded-card" />
          <Skeleton className="lg:col-span-4 h-72 rounded-card" />
        </div>
      </div>
    );
  }

  if (isError || !job) {
    return (
      <NotFoundState
        title="Pekerjaan tidak ditemukan"
        description="Pekerjaan yang Anda cari tidak tersedia."
        action={{ label: 'Kembali ke daftar pekerjaan', onClick: () => window.history.back() }}
      />
    );
  }

  const linkedContract = contractsData?.data.find((c) => c.job_id === job.id);

  const handlePublish = async () => {
    try {
      await publishMutation.mutateAsync(job.id);
      setConfirmPublishOpen(false);
      toast.success('Pekerjaan berhasil dipublikasikan dan lelang terbuka!');
      refetch();
    } catch {
      toast.error('Gagal mempublikasikan pekerjaan.');
    }
  };

  const handleCancel = async (reason: string) => {
    try {
      await cancelMutation.mutateAsync({ id: job.id, reason });
      setReasonCancelOpen(false);
      toast.success('Pekerjaan berhasil dibatalkan.');
      refetch();
    } catch {
      toast.error('Gagal membatalkan pekerjaan.');
    }
  };

  const canCancel = job.status === 'open' || job.status === 'draft';

  let nextMsg = '';
  let isMyTurn = false;
  if (job.status === 'draft') {
    isMyTurn = true;
    nextMsg = 'Pekerjaan masih berupa draft. Publikasikan agar vendor dapat menawar.';
  } else if (job.status === 'closed' || job.status === 'evaluating') {
    isMyTurn = true;
    nextMsg = 'Lelang telah berakhir. Tinjau daftar penawaran di bawah dan pilih pemenang.';
  } else if (job.status === 'open') {
    nextMsg = `Lelang sedang dibuka (${job.bids_count ?? 0} penawaran masuk).`;
  }

  let primaryCta: React.ReactNode = null;
  let secondaryCta: React.ReactNode = null;

  if (job.status === 'draft') {
    primaryCta = (
      <Button
        variant="primary"
        size="md"
        className="w-full bg-accent border-transparent text-white hover:opacity-90"
        onClick={() => setConfirmPublishOpen(true)}
        isLoading={publishMutation.isPending}
      >
        Publikasikan lelang
      </Button>
    );
    secondaryCta = (
      <Link to={`/requester/jobs/${job.id}/edit`} className="block">
        <Button variant="secondary" size="sm" className="w-full">
          Edit draft
        </Button>
      </Link>
    );
  } else if ((job.status === 'awarded' || job.status === 'contracted') && linkedContract) {
    primaryCta = (
      <Link to={`/requester/contracts/${linkedContract.id}`} className="block">
        <Button
          variant="primary"
          size="md"
          className="w-full bg-accent border-transparent text-white hover:opacity-90"
        >
          Buka kontrak
        </Button>
      </Link>
    );
  } else if (job.status === 'closed' || job.status === 'evaluating') {
    primaryCta = (
      <Button
        variant="primary"
        size="md"
        className="w-full bg-accent border-transparent text-white hover:opacity-90"
        onClick={() =>
          document.getElementById('evaluasi-penawaran')?.scrollIntoView({ behavior: 'smooth' })
        }
      >
        Pilih vendor
      </Button>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/requester/jobs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-accent-fg transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke pekerjaan saya</span>
      </Link>

      <PageHeader
        module="jobs"
        title={job.title}
        description={`${job.category?.name || 'Umum'} · ${job.location}`}
        badge={<StatusBadge status={job.status} domain="job" />}
        action={
          canCancel ? (
            <Button
              variant="secondary"
              size="sm"
              className="text-danger-fg border-danger-fg/30 hover:bg-danger-bg/20"
              onClick={() => setReasonCancelOpen(true)}
              isLoading={cancelMutation.isPending}
            >
              Batalkan pekerjaan
            </Button>
          ) : undefined
        }
      />

      {nextMsg && <NextStepBanner isMyTurn={isMyTurn} message={nextMsg} />}

      {(job.status === 'closed' || job.status === 'evaluating') && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-card border border-amber-300/80 bg-amber-50/70">
          <div>
            <p className="text-xs font-semibold text-ink">
              Batas waktu memilih vendor (2×24 jam setelah lelang ditutup)
            </p>
            <p className="text-2xs text-ink-soft mt-0.5">
              Segera pilih pemenang atau tutup tanpa pemenang sebelum waktu habis.
            </p>
          </div>
          <Countdown
            endsAt={new Date(Date.parse(job.ends_at) + 48 * 3600_000).toISOString()}
            expiredLabel="Batas evaluasi habis"
            size="lg"
          />
        </div>
      )}

      {(job.status === 'awarded' || job.status === 'contracted') && (
        <div className="p-4 rounded-card bg-success-bg/50 border border-success-fg/20 text-success-fg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">
                {job.status === 'contracted'
                  ? 'Pekerjaan telah dikontrakkan & aktif berjalan'
                  : 'Pemenang telah dipilih (menunggu persetujuan kontrak)'}
              </p>
              <p className="text-xs mt-0.5">
                Pantau perkembangan kontrak, pembayaran, dan hasil kerja di halaman detail kontrak.
              </p>
            </div>
          </div>
          {linkedContract && (
            <Link to={`/requester/contracts/${linkedContract.id}`} className="shrink-0">
              <Button variant="primary" size="sm" className="bg-accent border-transparent text-white">
                Buka kontrak
              </Button>
            </Link>
          )}
        </div>
      )}

      {job.status === 'no_award' && (
        <div className="p-4 rounded-card border border-line bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-semibold text-sm text-ink">Lelang ditutup tanpa pemenang</p>
            <p className="text-xs text-ink-soft">
              {job.cancellation_reason || 'Tidak ada penawaran vendor yang dipilih untuk pekerjaan ini.'}
            </p>
          </div>
          <Link to="/requester/jobs/new" className="shrink-0">
            <Button variant="primary" size="sm" className="bg-accent border-transparent text-white">
              Buat pekerjaan baru
            </Button>
          </Link>
        </div>
      )}

      {job.status === 'cancelled' && job.cancellation_reason && (
        <div className="p-4 rounded-card bg-danger-bg/40 border border-danger-fg/30 text-danger-fg text-sm space-y-1">
          <p className="font-semibold">Pekerjaan dibatalkan</p>
          <p className="text-xs">{job.cancellation_reason}</p>
        </div>
      )}

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
        <div className="order-1 lg:order-2 w-full lg:col-span-4">
          <SummaryPanel
            heading={
              job.current_lowest_amount !== null ? 'Penawaran terendah' : 'Batas anggaran atas'
            }
            amount={
              <MoneyText
                amount={job.current_lowest_amount ?? job.budget_max}
                fallback="Belum ada"
              />
            }
            amountSubtext={`${job.bids_count ?? 0} penawar masuk`}
            badge={<StatusBadge status={job.status} domain="job" />}
            items={[
              {
                label: 'Anggaran maksimal',
                value: <MoneyText amount={job.budget_max} />,
              },
              {
                label: 'Batas bawah (floor)',
                value: <MoneyText amount={job.price_floor} />,
              },
              {
                label: 'Skema pembayaran',
                value: getSchemeLabel(job),
              },
              {
                label: 'Batas lelang',
                value: <DateText value={job.ends_at} type="datetime" />,
              },
              {
                label: 'Tenggat pekerjaan',
                value: <DateText value={job.deadline} type="date" />,
              },
            ]}
            primaryAction={primaryCta}
            secondaryAction={secondaryCta}
            footer={
              <Link
                to={`/jobs/${job.id}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-xs text-accent-fg font-semibold hover:underline"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Buka tampilan publik</span>
              </Link>
            }
          />
        </div>

        <div className="order-2 lg:order-1 w-full lg:col-span-8 space-y-6">
          <section className="rounded-card border border-line bg-surface p-6 space-y-3">
            <h3 className="font-sans text-base font-semibold text-ink">Deskripsi kebutuhan</h3>
            <p className="text-sm text-ink-soft whitespace-pre-line leading-relaxed">
              {job.description}
            </p>
          </section>

          <section className="rounded-card border border-line bg-surface p-6 space-y-4">
            <h3 className="font-sans text-base font-semibold text-ink">Ruang lingkup pekerjaan</h3>
            <p className="text-sm text-ink-soft whitespace-pre-line leading-relaxed">
              {job.scope_of_work}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-line text-sm">
              <div>
                <span className="text-xs font-semibold text-ink-soft">Jumlah kebutuhan</span>
                <p className="font-semibold text-ink mt-0.5">
                  {job.quantity || 'Sesuai kesepakatan'}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Tenggat selesai</span>
                <p className="font-semibold text-ink mt-0.5">
                  <DateText value={job.deadline} type="date" />
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-ink-soft">Skema pembayaran</span>
                <p className="font-semibold text-ink mt-0.5">{getSchemeLabel(job)}</p>
              </div>
            </div>
          </section>

          {job.status !== 'draft' && job.status !== 'no_award' && (
            <div id="evaluasi-penawaran">
              <BidList jobId={job.id} jobStatus={job.status} paymentScheme={job.payment_scheme} />
            </div>
          )}
        </div>
      </div>

      {primaryCta && (
        <StickyActionBar
          label={job.title}
          sublabel={`${job.bids_count ?? 0} penawar`}
          action={primaryCta}
        />
      )}

      <ConfirmDialog
        isOpen={confirmPublishOpen}
        onClose={() => setConfirmPublishOpen(false)}
        onConfirm={handlePublish}
        title="Publikasikan Pekerjaan Ini?"
        description="Setelah dipublikasikan, lelang akan dibuka untuk penawaran dari vendor. Ruang lingkup dan ketentuan harga batas bawah tidak dapat diubah kembali."
        confirmLabel="Ya, Publikasikan Sekarang"
      />

      <ReasonDialog
        isOpen={reasonCancelOpen}
        onClose={() => setReasonCancelOpen(false)}
        onSubmit={handleCancel}
        title="Batalkan Pekerjaan Ini"
        description="Pekerjaan yang dibatalkan akan ditutup secara permanen dan tidak dapat dibuka kembali."
        label="Alasan Pembatalan"
        placeholder="Tuliskan alasan pembatalan pekerjaan ini (minimal 10 karakter)..."
        submitLabel="Batalkan Pekerjaan"
      />
    </div>
  );
}
