import { FileText, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface FileLinkProps {
  url: string | null | undefined
  label?: string
  className?: string
}

export function FileLink({ url, label = 'Buka Lampiran', className }: FileLinkProps) {
  if (!url) return null

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1.5 rounded-field border border-line bg-surface hover:bg-paper text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors',
        className
      )}
    >
      <FileText className="w-4 h-4 text-ink-soft" />
      <span>{label}</span>
      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
    </a>
  )
}
