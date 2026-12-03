import { Link } from 'react-router-dom'
import type { Job } from '@/types/api'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Countdown } from '@/components/shared/Countdown'
import { PriceTag } from '@/components/shared/PriceTag'
import { DateText } from '@/components/shared/DateText'
import { MapPin, Calendar, Tag } from 'lucide-react'

export interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Link to={`/jobs/${job.id}`} className="block h-full group">
      <Card clickable className="h-full flex flex-col justify-between p-5 space-y-4">
        <div className="space-y-3">
          {/* Header row: Category & Status */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full min-w-0 max-w-full">
              <Tag className="w-3 h-3 shrink-0" />
              <span className="truncate">{job.category?.name || 'Kategori Jasa'}</span>
            </span>
            <StatusBadge status={job.status} domain="job" className="shrink-0" />
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-lg text-ink line-clamp-2 group-hover:text-brand-600 transition-colors">
            {job.title}
          </h3>

          {/* Scope / Description snippet */}
          <p className="text-xs text-ink-soft line-clamp-2 leading-relaxed">
            {job.scope_of_work || job.description}
          </p>
        </div>

        {/* Location & Deadline */}
        <div className="space-y-3 pt-3 border-t border-line">
          <div className="grid grid-cols-2 gap-2 text-xs text-ink-soft">
            <div className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-ink-soft/70 shrink-0" />
              <span className="truncate">{job.location}</span>
            </div>
            <div className="flex items-center gap-1.5 justify-end">
              <Calendar className="w-3.5 h-3.5 text-ink-soft/70 shrink-0" />
              <span>Selesai <DateText value={job.deadline} type="date" /></span>
            </div>
          </div>

          {/* Price & Countdown footer */}
          <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
            <PriceTag
              amount={job.current_lowest_amount}
              budgetMax={job.budget_max}
              variant="compact"
            />
            {job.status === 'open' && <Countdown endsAt={job.ends_at} />}
          </div>
        </div>
      </Card>
    </Link>
  )
}
