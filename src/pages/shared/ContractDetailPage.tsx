import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContract, useAcceptCompletion, useRequestRevision } from '@/features/contracts/hooks';
import { getContractActions } from '@/features/contracts/permissions';
import { getSchemeLabel, getStageLabel } from '@/lib/payment';
import { useMe } from '@/features/auth/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { SummaryPanel } from '@/components/shared/SummaryPanel';
import { StickyActionBar } from '@/components/shared/StickyActionBar';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Skeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { ContractStepper } from '@/features/contracts/ContractStepper';
import { ApprovalStatus } from '@/features/contracts/ApprovalStatus';
import { ContractSummary } from '@/features/contracts/ContractSummary';
import { PaymentPanel } from '@/features/payments/PaymentPanel';
import { WorkUpdateTimeline } from '@/features/work/WorkUpdateTimeline';
import { WorkSubmissionForm } from '@/features/work/WorkSubmissionForm';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { TypedConfirmDialog } from '@/components/shared/TypedConfirmDialog';
import { NextStepBanner } from '@/components/shared/NextStepBanner';
import { Countdown } from '@/components/shared/Countdown';
import { TYPED_CONFIRM } from '@/config/typedConfirm';
import { ReasonDialog } from '@/components/shared/ReasonDialog';
import { NotFoundState, ForbiddenState } from '@/components/shared/StateComponents';
import { toast } from 'sonner';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  AlertCircle,
  RotateCcw,
  Printer,
} from 'lucide-react';

export function ContractDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [renderNow] = useState(() => Date.now());
  const contractId = parseInt(id || '0', 10);

  const { data: me } = useMe();
  const { data: contract, isLoading, isError, error, refetch } = useContract(contractId);

  const acceptMutation = useAcceptCompletion();
  const revisionMutation = useRequestRevision();

  const [confirmAcceptOpen, setConfirmAcceptOpen] = useState(false);
  const [revisionDialogOpen, setRevisionDialogOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Memuat detail kontrak">
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="h-14 w-full rounded-card" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Skeleton className="lg:col-span-8 h-96 rounded-card" />
          <Skeleton className="lg:col-span-4 h-72 rounded-card" />
        </div>
      </div>
    );
  }

  const errStatus = (error as { status?: number })?.status;
  if (errStatus === 403) {
    return (
      <ForbiddenState
        title="Akses ditolak"
        description="Anda bukan pihak yang terlibat dalam kontrak kerja sama ini."
        action={{ label: 'Kembali ke daftar kontrak', onClick: () => window.history.back() }}
      />
    );
  }

  if (isError || !contract) {
    return (
      <NotFoundState
        title="Kontrak tidak ditemukan"
        description="Kontrak kerja sama yang Anda tuju tidak ditemukan dalam sistem."
        action={{ label: 'Kembali ke daftar kontrak', onClick: () => window.history.back() }}
      />
    );
  }

  const role = me?.role || 'requester';
  const backUrl = role === 'requester' ? '/requester/contracts' : '/vendor/contracts';
  const actions = getContractActions(contract, role);
  const counterpart = role === 'requester' ? contract.vendor : contract.requester;

  const latestRevision = contract.work_updates?.find(
    (w) => w.update_type === 'revision_request',
  );

  const handleAcceptCompletion = async () => {
    try {
      await acceptMutation.mutateAsync(contract.id);
      setConfirmAcceptOpen(false);
      toast.success('Hasil pekerjaan berhasil diterima! Tahap pelunasan akhir kini dibuka.');
      refetch();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal menerima hasil pekerjaan.';
      toast.error(msg);
    }
  };

  const handleRequestRevision = async (reason: string) => {
    try {
      await revisionMutation.mutateAsync({ contractId: contract.id, reason });
      setRevisionDialogOpen(false);
      toast.success('Permintaan perbaikan telah dikirimkan kepada Vendor.');
      refetch();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal mengirimkan permintaan perbaikan.';
      toast.error(msg);
    }
  };

  let isMyTurn = false;
  let nextMsg = '';
  if (contract.status === 'awaiting_approval') {
    if (actions.canApprove) {
      isMyTurn = true;
      nextMsg = 'Giliran Anda: setujui kontrak agar pekerjaan dapat dimulai.';
    } else {
      nextMsg = `Menunggu ${role === 'requester' ? 'Vendor' : 'Pencari Jasa'} menyetujui kontrak.`;
    }
  } else if (contract.status === 'active' && actions.waitingForDp) {
    nextMsg = 'Menunggu DP dikonfirmasi sebelum Vendor mulai bekerja.';
  } else if (['active', 'in_progress', 'revision_requested'].includes(contract.status)) {
    if (role === 'vendor') {
      isMyTurn = true;
      nextMsg =
        contract.status === 'revision_requested'
          ? 'Giliran Anda: kirim ulang hasil perbaikan pekerjaan.'
          : 'Giliran Anda: kerjakan dan kirim hasil pekerjaan.';
    } else {
      nextMsg = 'Menunggu Vendor mengerjakan dan mengirim hasil pekerjaan.';
    }
  } else if (contract.status === 'awaiting_acceptance') {
    if (role === 'requester') {
      isMyTurn = true;
      nextMsg = 'Giliran Anda: periksa dan terima hasil pekerjaan.';
    } else {
      nextMsg = 'Menunggu Pencari Jasa memeriksa hasil pekerjaan.';
    }
  } else if (contract.status === 'completed') {
    const nextStage = contract.payments_summary?.next_payment_stage;
    if (role === 'requester' && nextStage) {
      isMyTurn = true;
      nextMsg = 'Giliran Anda: catat pembayaran pelunasan.';
    } else {
      nextMsg = 'Menunggu pelunasan dan konfirmasi pembayaran.';
    }
  }

  const scrollToSection = (idAttr: string) => {
    document.getElementById(idAttr)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  let primaryCta: React.ReactNode = null;
  let secondaryCta: React.ReactNode = null;

  if (actions.canAcceptOrRevise) {
    primaryCta = (
      <Button
        variant="primary"
        size="md"
        className="w-full bg-accent border-transparent text-white hover:opacity-90"
        onClick={() => setConfirmAcceptOpen(true)}
      >
        Terima hasil pekerjaan
      </Button>
    );
    secondaryCta = (
      <Button
        variant="secondary"
        size="sm"
        className="w-full"
        onClick={() => setRevisionDialogOpen(true)}
      >
        Minta perbaikan
      </Button>
    );
  } else if (actions.canApprove) {
    primaryCta = (
      <Button
        variant="primary"
        size="md"
        className="w-full bg-accent border-transparent text-white hover:opacity-90"
        onClick={() => scrollToSection('persetujuan-kontrak')}
      >
        Setujui kontrak
      </Button>
    );
  } else if (contract.status === 'completed' || actions.waitingForDp) {
    primaryCta = (
      <Button
        variant="primary"
        size="md"
        className="w-full bg-accent border-transparent text-white hover:opacity-90"
        onClick={() => scrollToSection('pembayaran-kontrak')}
      >
        Lihat pembayaran
      </Button>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to={backUrl}
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-accent-fg transition-colors print:hidden"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke daftar kontrak</span>
      </Link>

      <PageHeader
        module="contracts"
        title={contract.job?.title || `Kontrak #${contract.id}`}
        description={`Kontrak #${contract.id}`}
        badge={<StatusBadge status={contract.status} domain="contract" />}
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => window.print()}
            className="gap-1.5 print:hidden"
          >
            <Printer className="w-4 h-4 text-ink-soft" />
            <span>Cetak ringkasan</span>
          </Button>
        }
      />

      {nextMsg && <NextStepBanner isMyTurn={isMyTurn} message={nextMsg} />}

      {contract.status === 'awaiting_approval' && contract.created_at && (() => {
        const approvalDeadline = new Date(Date.parse(contract.created_at) + 48 * 3600_000).toISOString();
        const isApprovalExpired = Date.parse(approvalDeadline) <= renderNow;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-card border border-amber-300/80 bg-amber-50/70">
              <div>
                <p className="text-xs font-semibold text-ink">
                  Batas waktu persetujuan vendor (2×24 jam setelah kontrak dibuat)
                </p>
                <p className="text-2xs text-ink-soft mt-0.5">
                  {role === 'vendor'
                    ? 'Segera setujui kontrak agar pekerjaan dan pembayaran dapat dimulai.'
                    : 'Menunggu vendor menyetujui kontrak sebelum batas waktu berakhir.'}
                </p>
              </div>
              <Countdown
                endsAt={approvalDeadline}
                expiredLabel="Batas persetujuan habis"
                size="lg"
              />
            </div>

            {isApprovalExpired && role === 'requester' && (
              <div className="p-4 rounded-card border border-danger-fg/30 bg-danger-bg/30 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-ink">
                    Batas waktu 2×24 jam persetujuan vendor telah terlewati
                  </p>
                  <p className="text-2xs text-ink-soft mt-0.5">
                    Pilih tindakan lanjutan: perpanjang batas waktu 2 hari lagi, batalkan kontrak untuk memilih vendor lain, atau batalkan pekerjaan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => toast.info('Perpanjangan batas persetujuan 2×24 jam memerlukan dukungan endpoint backend (Q-37).')}
                  >
                    Perpanjang 2 hari
                  </Button>
                  <Link to={`/requester/jobs/${contract.job_id}`}>
                    <Button variant="secondary" size="sm">
                      Batalkan kontrak & pilih vendor lain
                    </Button>
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => toast.info('Pembatalan pekerjaan dari kontrak kedaluwarsa memerlukan endpoint backend (Q-37).')}
                  >
                    Batalkan pekerjaan
                  </Button>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {contract.payment_scheme === 'dp_percentage' &&
        contract.vendor_approved_at &&
        contract.payments_summary?.next_payment_stage === 'dp' && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-card border border-amber-300/80 bg-amber-50/70">
            <div>
              <p className="text-xs font-semibold text-ink">
                Batas waktu kirim bukti DP (24 jam setelah kontrak disetujui)
              </p>
              <p className="text-2xs text-ink-soft mt-0.5">
                Transfer DP ke rekening vendor dan unggah bukti agar pengerjaan dapat dimulai.
              </p>
            </div>
            <Countdown
              endsAt={new Date(Date.parse(contract.vendor_approved_at) + 24 * 3600_000).toISOString()}
              expiredLabel="Batas kirim DP habis"
              size="lg"
            />
          </div>
        )}

      {contract.status === 'completed' &&
        contract.updated_at &&
        (contract.payments_summary?.next_payment_stage === 'final' ||
          contract.payments_summary?.next_payment_stage === 'full') && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-card border border-amber-300/80 bg-amber-50/70">
            <div>
              <p className="text-xs font-semibold text-ink">
                Batas waktu pelunasan / pembayaran 100% (24 jam setelah pekerjaan selesai)
              </p>
              <p className="text-2xs text-ink-soft mt-0.5">
                Pencari Jasa wajib mengirim bukti transfer dan Vendor mengonfirmasi penerimaan dana.
              </p>
            </div>
            <Countdown
              endsAt={new Date(Date.parse(contract.updated_at) + 24 * 3600_000).toISOString()}
              expiredLabel="Batas pelunasan habis"
              size="lg"
            />
          </div>
        )}

      <ContractStepper status={contract.status} />

      {contract.status === 'closed' && (
        <div className="rounded-card bg-success-bg/50 border border-success-fg/20 p-4 text-success-fg flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Kerja sama selesai penuh</p>
            <p className="text-xs mt-0.5">
              Hasil pekerjaan telah diterima dan seluruh kewajiban pembayaran manual terkonfirmasi lunas.
            </p>
          </div>
        </div>
      )}

      {contract.status === 'cancelled' && (
        <div className="rounded-card bg-danger-bg/40 border border-danger-fg/30 p-4 text-danger-fg flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Kontrak dibatalkan</p>
            <p className="text-xs mt-0.5">
              {contract.cancellation_reason ||
                contract.cancel_reason ||
                'Kontrak ini telah dibatalkan.'}
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
        <div className="order-1 lg:order-2 w-full lg:col-span-4">
          <SummaryPanel
            heading="Nilai kontrak"
            amount={<MoneyText amount={contract.total_price} />}
            amountSubtext={getSchemeLabel(contract)}
            badge={<StatusBadge status={contract.status} domain="contract" />}
            items={[
              {
                label: role === 'requester' ? 'Vendor pelaksana' : 'Pencari Jasa',
                value: counterpart?.display_name || 'Tidak diketahui',
              },
              {
                label: 'Tenggat selesai',
                value: <DateText value={contract.deadline} type="date" />,
              },
              ...(contract.payments_summary
                ? [
                    {
                      label: 'Sudah terkonfirmasi',
                      value: (
                        <span className="tabular-nums text-success-fg">
                          <MoneyText amount={contract.payments_summary.confirmed_total} />
                        </span>
                      ),
                    },
                    {
                      label: 'Sisa tagihan',
                      value: (
                        <span className="tabular-nums">
                          <MoneyText amount={contract.payments_summary.outstanding} />
                        </span>
                      ),
                    },
                  ]
                : []),
            ]}
            primaryAction={primaryCta}
            secondaryAction={secondaryCta}
          />
        </div>

        <div className="order-2 lg:order-1 w-full lg:col-span-8 space-y-6">
          <div id="persetujuan-kontrak">
            <ApprovalStatus contract={contract} role={role} />
          </div>

          <ContractSummary contract={contract} />

          <section className="rounded-card border border-line bg-surface p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
              <SectionHeader
                module="contracts"
                title="Pelaksanaan & log pekerjaan"
                description="Pembaruan progres pengerjaan, serah terima hasil kerja, dan revisi."
              />

              {actions.canAcceptOrRevise && (
                <div className="flex items-center gap-2 flex-wrap print:hidden">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setRevisionDialogOpen(true)}
                  >
                    Minta perbaikan
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    className="bg-accent border-transparent text-white hover:opacity-90"
                    onClick={() => setConfirmAcceptOpen(true)}
                  >
                    Terima hasil
                  </Button>
                </div>
              )}
            </div>

            {actions.waitingForDp && (
              <div className="p-4 rounded-field bg-warning-bg/40 border border-warning-fg/20 text-warning-fg text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Menunggu DP dikonfirmasi sebelum bekerja</p>
                  <p className="mt-0.5 leading-relaxed">
                    Kontrak ini memakai skema Uang Muka ({getStageLabel('dp', contract)}). Anda baru
                    dapat memulai pengerjaan setelah Pencari Jasa mencatat DP dan Anda mengonfirmasinya.
                  </p>
                </div>
              </div>
            )}

            {contract.status === 'revision_requested' && latestRevision && (
              <div className="p-4 rounded-field bg-warning-bg/40 border border-warning-fg/30 text-ink text-xs space-y-2">
                <div className="flex items-center gap-2 font-semibold text-warning-fg">
                  <RotateCcw className="w-4 h-4" />
                  <span>Pencari Jasa meminta perbaikan</span>
                </div>
                <p className="bg-surface p-3 rounded-field border border-line whitespace-pre-line leading-relaxed">
                  &ldquo;{latestRevision.description || latestRevision.message}&rdquo;
                </p>
                <p className="text-ink-soft">
                  {role === 'vendor'
                    ? 'Tinjau catatan perbaikan di atas lalu serahkan kembali hasil melalui formulir di bawah.'
                    : 'Menunggu vendor menyelesaikan perbaikan dan mengirimkan ulang hasilnya.'}
                </p>
              </div>
            )}

            {contract.status === 'awaiting_acceptance' && role === 'vendor' && (
              <div className="p-4 rounded-field bg-info-bg/50 border border-info-fg/20 text-info-fg text-xs flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Hasil pekerjaan telah diserahkan</p>
                  <p className="mt-0.5 leading-relaxed">
                    Pencari Jasa sedang memeriksa hasil pekerjaan Anda untuk diterima atau diminta perbaikan.
                  </p>
                </div>
              </div>
            )}

            {(actions.canSubmitProgress || actions.canSubmitCompletion) && (
              <div className="print:hidden">
                <WorkSubmissionForm
                  contractId={contract.id}
                  status={contract.status}
                  onSuccess={() => refetch()}
                />
              </div>
            )}

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-semibold text-ink-soft">
                Riwayat pembaruan & log pengerjaan
              </h4>
              <WorkUpdateTimeline updates={contract.work_updates || []} />
            </div>
          </section>

          <div id="pembayaran-kontrak">
            <PaymentPanel
              contract={contract}
              role={role}
              onRefetchContract={() => refetch()}
            />
          </div>
        </div>
      </div>

      {primaryCta && (
        <StickyActionBar
          label={contract.job?.title || `Kontrak #${contract.id}`}
          sublabel={nextMsg || undefined}
          action={primaryCta}
        />
      )}

      {TYPED_CONFIRM.accept_completion.enabled ? (
        <TypedConfirmDialog
          open={confirmAcceptOpen}
          onOpenChange={setConfirmAcceptOpen}
          actionKey="accept_completion"
          title="Terima Hasil Pekerjaan Ini?"
          summary={
            <div className="space-y-1">
              <p>
                <span className="text-ink-soft">Vendor:</span>{' '}
                <strong>{contract.vendor?.display_name || 'Vendor'}</strong>
              </p>
              <p>
                <span className="text-ink-soft">Nilai Kontrak:</span>{' '}
                <strong className="font-mono">
                  <MoneyText amount={contract.total_price} />
                </strong>
              </p>
            </div>
          }
          consequences={[
            'Kontrak berlanjut ke tahap pembayaran pelunasan.',
            'Permintaan perbaikan tidak dapat diajukan setelah hasil diterima.',
          ]}
          confirmLabel="Terima hasil pekerjaan"
          onConfirm={handleAcceptCompletion}
          isPending={acceptMutation.isPending}
        />
      ) : (
        <ConfirmDialog
          isOpen={confirmAcceptOpen}
          onClose={() => setConfirmAcceptOpen(false)}
          onConfirm={handleAcceptCompletion}
          title="Terima Hasil Pekerjaan Ini?"
          description="Pastikan Anda telah memeriksa berkas lampiran dan penjelasan hasil pekerjaan yang dikirimkan oleh Vendor. Setelah diterima, kontrak akan berlanjut ke tahap pembayaran pelunasan."
          confirmLabel="Ya, Terima Hasil Pekerjaan"
        />
      )}

      <ReasonDialog
        isOpen={revisionDialogOpen}
        onClose={() => setRevisionDialogOpen(false)}
        onSubmit={handleRequestRevision}
        title="Minta Perbaikan Hasil Pekerjaan"
        description="Jelaskan secara spesifik apa saja yang perlu diperbaiki atau disesuaikan oleh Vendor agar hasil kerja memenuhi kesepakatan ruang lingkup."
        label="Catatan Permintaan Perbaikan (Revisi)"
        placeholder="Tuliskan catatan perbaikan secara rinci (minimal 10 karakter)..."
        submitLabel="Kirim Permintaan Perbaikan"
      />
    </div>
  );
}
