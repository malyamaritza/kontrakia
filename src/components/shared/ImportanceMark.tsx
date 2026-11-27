import { IMPORTANCE_LABEL, type Importance } from '@/config/priority'
import { Coins, ShieldCheck, Cog, Info } from 'lucide-react'

interface ImportanceMarkProps {
  importance: Importance
  className?: string
}

export function ImportanceMark({ importance, className = '' }: ImportanceMarkProps) {
  const Icon =
    importance === 'money'
      ? Coins
      : importance === 'commitment'
      ? ShieldCheck
      : importance === 'progress'
      ? Cog
      : Info

  const colorClass =
    importance === 'money' || importance === 'commitment'
      ? 'text-ink font-semibold'
      : 'text-ink-soft font-medium'

  return (
    <span className={`inline-flex items-center gap-1 text-xs ${colorClass} ${className}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{IMPORTANCE_LABEL[importance]}</span>
    </span>
  )
}
