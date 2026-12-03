import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

export interface PipelineStage {
  id: string;
  label: string;
  count?: number;
  to: string;
  highlight?: boolean;
}

export interface PipelineRailProps {
  activeJobsCount: number;
  awaitingEvaluationCount: number;
  activeContractsCount: number;
}

export function PipelineRail({
  activeJobsCount,
  awaitingEvaluationCount,
  activeContractsCount,
}: PipelineRailProps) {
  const stages: PipelineStage[] = [
    {
      id: 'draft',
      label: 'Draft',
      to: '/requester/jobs?tab=draft',
    },
    {
      id: 'open',
      label: 'Lelang dibuka',
      count: activeJobsCount,
      to: '/requester/jobs?tab=open',
    },
    {
      id: 'evaluating',
      label: 'Evaluasi',
      count: awaitingEvaluationCount,
      to: '/requester/jobs?tab=evaluating',
      highlight: awaitingEvaluationCount > 0,
    },
    {
      id: 'contract',
      label: 'Kontrak berjalan',
      count: activeContractsCount,
      to: '/requester/contracts',
    },
    {
      id: 'done',
      label: 'Selesai',
      to: '/requester/history',
    },
  ];

  return (
    <section aria-label="Jalur pekerjaan" className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 className="font-sans text-lg font-semibold text-ink">Jalur pekerjaan</h2>
        <span className="text-xs text-ink-soft">Klik tahap untuk membuka daftar</span>
      </div>

      <div className="rounded-card border border-line bg-surface p-3 sm:p-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
          {stages.map((stage, idx) => (
            <Link
              key={stage.id}
              to={stage.to}
              className={cn(
                'group relative flex flex-col justify-between rounded-field border p-3.5 transition-colors min-h-[76px] min-w-0',
                stage.highlight
                  ? 'border-accent/60 bg-accent-soft/60 hover:bg-accent-soft'
                  : 'border-line bg-paper/40 hover:border-accent/50 hover:bg-paper',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink-soft group-hover:text-ink truncate">
                  {stage.label}
                </span>
                {idx < stages.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-line shrink-0"
                  />
                )}
              </div>

              <p
                className={cn(
                  'mt-2 font-display text-2xl font-bold tabular-nums',
                  stage.highlight ? 'text-accent-fg' : 'text-ink',
                )}
              >
                {typeof stage.count === 'number' ? stage.count : '—'}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
