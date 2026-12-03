import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { UrgencyChip } from '@/components/shared/UrgencyChip';
import { ImportanceMark } from '@/components/shared/ImportanceMark';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Legend } from '@/components/shared/Legend';
import {
  getUrgency,
  getImportance,
  sortActionItems,
  formatActionTime,
  type ActionItem,
  type ActionKind,
} from '@/lib/priority';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';

interface NeedsActionListProps {
  items: ActionItem[];
  now?: number;
}

const ACTION_BUTTON_LABEL: Record<ActionKind, string> = {
  approve_contract: 'Setujui kontrak',
  evaluate_bids: 'Pilih vendor',
  accept_result: 'Periksa hasil',
  confirm_payment: 'Konfirmasi pembayaran',
  record_payment: 'Catat pembayaran',
  send_result: 'Kirim hasil',
  fix_revision: 'Perbaiki hasil',
  auction_closing: 'Lihat lelang',
  outbid: 'Tawar lagi',
};

export function NeedsActionList({ items, now }: NeedsActionListProps) {
  const [defaultNow] = useState(() => Date.now());
  const currentNow = now ?? defaultNow;
  const sorted = sortActionItems(items, currentNow);

  return (
    <section className="space-y-3" aria-label="Perlu tindakan Anda">
      <SectionHeader
        module="activity"
        title="Perlu tindakan Anda"
        description={
          sorted.length > 0
            ? 'Diurutkan dari tenggat tercepat dan dampak paling penting.'
            : 'Semua pekerjaan dan kontrak berjalan lancar.'
        }
        action={<Legend align="right" />}
      />

      {sorted.length === 0 ? (
        <div className="rounded-card border border-line bg-surface p-6 text-center text-xs text-ink-soft flex flex-col items-center gap-2">
          <CheckCircle2 className="w-6 h-6 text-accent-fg" />
          <p className="font-medium text-ink">Tidak ada yang perlu Anda kerjakan sekarang.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {sorted.map((item) => {
            const urgency = getUrgency(item, currentNow);
            const importance = getImportance(item.kind);
            const isHighImportance =
              importance === 'money' || importance === 'commitment';
            const timeText = formatActionTime(item, currentNow);

            return (
              <div
                key={item.id}
                className={cn(
                  'rounded-card bg-surface p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors',
                  isHighImportance ? 'border border-ink/40' : 'border border-line',
                )}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <UrgencyChip urgency={urgency} timeLabel={timeText ?? undefined} />
                    <ImportanceMark importance={importance} />
                  </div>
                  <p
                    className={cn(
                      'text-sm sm:text-base text-ink truncate',
                      isHighImportance ? 'font-semibold' : 'font-medium',
                    )}
                  >
                    {item.title}
                  </p>
                  {item.counterpart_name && (
                    <p className="text-xs text-ink-soft">
                      Pihak lawan: {item.counterpart_name}
                    </p>
                  )}
                </div>

                <Link to={item.href} className="shrink-0">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full sm:w-auto bg-accent border-transparent text-white hover:opacity-90"
                  >
                    {ACTION_BUTTON_LABEL[item.kind]}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
