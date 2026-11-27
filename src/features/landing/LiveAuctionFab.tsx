import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useMe } from '@/features/auth/hooks'
import { jobsService } from '@/services/jobs'
import { CategoryIcon } from '@/components/icons/CategoryIcons'
import { Countdown } from '@/components/shared/Countdown'
import { formatRupiah } from '@/lib/format'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { X } from 'lucide-react'

export function LiveAuctionFab() {
  const { data: user } = useMe()
  const scrollProgress = useScrollProgress()
  const [timerReady, setTimerReady] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [open, setOpen] = useState(false)
  const fabRef = useRef<HTMLButtonElement>(null)

  const isRequester = user?.role === 'requester'
  const isVendor = user?.role === 'vendor'

  const { data, isLoading, isError } = useQuery({
    queryKey: ['fab-open-jobs'],
    queryFn: () => jobsService.getJobs({ per_page: 3, status: 'open' }),
    refetchInterval: 30_000,
    staleTime: 15_000,
    enabled: !isRequester && !dismissed,
  })

  useEffect(() => {
    const t = setTimeout(() => setTimerReady(true), 4000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        fabRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const jobs = data?.data || []
  const totalOpen = data?.meta?.total ?? jobs.length
  const nearFooter = scrollProgress > 0.88
  const visible = !isRequester && !dismissed && !isError && !nearFooter && (timerReady || scrollProgress > 0.12) && (isLoading || jobs.length > 0)

  if (!visible) return null

  return (
    <div className="fixed z-40 bottom-4 right-4 sm:bottom-6 sm:right-6 max-sm:left-1/2 max-sm:-translate-x-1/2 max-sm:right-auto">
      {open && (
        <div
          id="live-auction-fab-panel"
          role="dialog"
          aria-label="Lelang dibuka sekarang"
          className="mb-3 w-[340px] sm:w-[360px] rounded-card bg-surface border border-line shadow-float p-4 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <span className="font-display font-bold text-sm text-ink">
              {isVendor ? 'Tawar sekarang' : 'Lihat lelang yang dibuka'}
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                fabRef.current?.focus()
              }}
              className="p-1 rounded-full text-ink-soft hover:text-ink hover:bg-paper"
              aria-label="Tutup panel lelang"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <div className="h-12 rounded-field bg-paper-sunken animate-pulse" />
              <div className="h-12 rounded-field bg-paper-sunken animate-pulse" />
              <div className="h-12 rounded-field bg-paper-sunken animate-pulse" />
            </div>
          ) : (
            <div className="space-y-2">
              {jobs.map((job) => (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  className="flex items-center justify-between gap-2.5 p-2.5 rounded-field border border-line hover:border-brand-600 bg-paper transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CategoryIcon categoryId={job.category_id} className="w-7 h-7 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-ink truncate">{job.title}</p>
                      <div className="text-[11px] text-ink-soft flex items-center gap-1.5">
                        <span>
                          Terendah{' '}
                          <strong className="font-mono text-ink tabular-nums">
                            {job.current_lowest_amount
                              ? formatRupiah(job.current_lowest_amount)
                              : formatRupiah(job.budget_max ?? 0)}
                          </strong>
                        </span>
                        <span>·</span>
                        <Countdown endsAt={job.ends_at} />
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-brand-700 shrink-0">Tawar</span>
                </Link>
              ))}
            </div>
          )}

          <Link
            to="/jobs"
            className="block text-center text-xs font-semibold text-brand-700 hover:underline pt-1"
          >
            Lihat semua lelang
          </Link>
        </div>
      )}

      <div className="flex items-center gap-1.5 bg-ink text-white rounded-full pl-3.5 pr-2 py-2 shadow-float">
        <button
          ref={fabRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="live-auction-fab-panel"
          className="inline-flex items-center gap-2 text-xs font-semibold"
        >
          <span className="w-2 h-2 rounded-full bg-brand-600 shrink-0" />
          <span>Lelang dibuka sekarang</span>
          <span className="px-1.5 py-0.5 rounded-full bg-signal text-ink font-mono font-bold text-[11px] tabular-nums">
            {totalOpen}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="p-1 rounded-full text-paper/70 hover:text-white"
          aria-label="Sembunyikan tombol lelang"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
