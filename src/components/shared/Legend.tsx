import { useState } from 'react';
import { HelpCircle, X, Coins, ShieldCheck } from 'lucide-react';
import { ModuleTile } from '@/components/shared/ModuleTile';
import { UrgencyChip } from '@/components/shared/UrgencyChip';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';

export interface LegendProps {
  className?: string;
  align?: 'left' | 'right';
}

export function Legend({ className, align = 'left' }: LegendProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-field border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-ink/30 transition-colors"
      >
        <HelpCircle className="h-3.5 w-3.5 shrink-0" />
        <span>Arti warna dan ikon</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Arti warna dan ikon ruang kerja"
          className={cn(
            'absolute z-50 mt-2 w-72 sm:w-96 rounded-card border border-line bg-surface p-4 shadow-float space-y-4 text-xs',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <p className="font-semibold text-ink">Panduan warna & ikon</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup panduan"
              className="rounded-chip p-1 text-ink-soft hover:bg-paper hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-ink">1. Bagian (modul)</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <ModuleTile module="jobs" size="sm" />
                <span className="text-ink-soft">Lelang & pekerjaan</span>
              </div>
              <div className="flex items-center gap-2">
                <ModuleTile module="contracts" size="sm" />
                <span className="text-ink-soft">Kontrak & berjalan</span>
              </div>
              <div className="flex items-center gap-2">
                <ModuleTile module="payments" size="sm" />
                <span className="text-ink-soft">Pembayaran</span>
              </div>
              <div className="flex items-center gap-2">
                <ModuleTile module="activity" size="sm" />
                <span className="text-ink-soft">Aktivitas & profil</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-ink">2. Urgensi (kecepatan tindak lanjut)</p>
            <div className="flex flex-wrap items-center gap-2">
              <UrgencyChip urgency="critical" />
              <UrgencyChip urgency="today" />
              <UrgencyChip urgency="soon" />
              <UrgencyChip urgency="calm" />
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-semibold text-ink">3. Status (pil lembut)</p>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand" withDot>Berjalan</Badge>
              <Badge tone="warning" withDot>Menunggu</Badge>
              <Badge tone="success" withDot>Selesai</Badge>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-semibold text-ink">4. Kepentingan</p>
            <div className="flex flex-wrap gap-3 text-ink-soft">
              <span className="inline-flex items-center gap-1 font-semibold text-ink">
                <Coins className="h-3.5 w-3.5" /> Menyangkut uang
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-ink">
                <ShieldCheck className="h-3.5 w-3.5" /> Mengikat kerja sama
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
