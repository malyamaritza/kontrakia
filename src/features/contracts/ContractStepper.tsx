import { Check, Clock, AlertTriangle, XCircle } from 'lucide-react'
import type { ContractStatus } from '@/types/api'

interface ContractStepperProps {
  status: ContractStatus
}

interface Step {
  id: string
  title: string
  statuses: ContractStatus[]
}

const STEPS: Step[] = [
  { id: 'approval', title: 'Persetujuan', statuses: ['awaiting_approval'] },
  { id: 'work', title: 'Pengerjaan', statuses: ['active', 'in_progress'] },
  { id: 'acceptance', title: 'Penerimaan', statuses: ['awaiting_acceptance', 'revision_requested'] },
  { id: 'payment', title: 'Pembayaran', statuses: ['completed'] },
  { id: 'closed', title: 'Selesai', statuses: ['closed'] },
]

export function ContractStepper({ status }: ContractStepperProps) {
  if (status === 'cancelled') {
    return (
      <div className="p-4 rounded-card bg-danger-bg/40 border border-danger-fg/30 flex items-center gap-3 text-danger-fg">
        <XCircle className="w-5 h-5 shrink-0" />
        <div>
          <p className="font-bold text-sm">Kontrak Dibatalkan</p>
          <p className="text-xs opacity-90">Kontrak kerja sama ini telah dibatalkan.</p>
        </div>
      </div>
    )
  }

  // Determine current active step index
  let activeIndex = 0
  if (status === 'awaiting_approval') activeIndex = 0
  else if (['active', 'in_progress'].includes(status)) activeIndex = 1
  else if (['awaiting_acceptance', 'revision_requested'].includes(status)) activeIndex = 2
  else if (status === 'completed') activeIndex = 3
  else if (status === 'closed') activeIndex = 4

  const isRevision = status === 'revision_requested'

  return (
    <div className="p-4 rounded-card bg-paper border border-line shadow-xs">
      <div className="grid grid-cols-5 gap-2 relative">
        {STEPS.map((step, idx) => {
          const isDone = idx < activeIndex || status === 'closed'
          const isCurrent = idx === activeIndex && status !== 'closed'

          return (
            <div key={step.id} className="flex flex-col items-center text-center relative z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  isDone
                    ? 'bg-signal-success text-white shadow-xs'
                    : isCurrent
                    ? isRevision && idx === 2
                      ? 'bg-amber-500 text-white ring-4 ring-amber-100'
                      : 'bg-brand-600 text-white ring-4 ring-brand-100'
                    : 'bg-paper-sunken border border-line text-ink-soft'
                }`}
              >
                {isDone ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : isCurrent ? (
                  isRevision && idx === 2 ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Clock className="w-4 h-4" />
                  )
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>

              <div className="mt-2 hidden sm:block">
                <span
                  className={`text-xs block font-bold leading-tight ${
                    isCurrent
                      ? isRevision && idx === 2
                        ? 'text-amber-700'
                        : 'text-accent'
                      : isDone
                      ? 'text-ink font-semibold'
                      : 'text-ink-soft'
                  }`}
                >
                  {isCurrent && isRevision && idx === 2 ? 'Revisi Diminta' : step.title}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      {/* Mobile active step caption to prevent 5-column label overlap at 360px/390px */}
      <div className="mt-3 pt-2.5 border-t border-line flex items-center justify-between text-xs sm:hidden">
        <span className="text-ink-soft">Tahap {activeIndex + 1} dari {STEPS.length}</span>
        <span
          className={`font-semibold ${
            isRevision && activeIndex === 2 ? 'text-amber-700' : 'text-accent'
          }`}
        >
          {isRevision && activeIndex === 2 ? 'Revisi Diminta' : STEPS[activeIndex].title}
        </span>
      </div>
    </div>
  )
}
