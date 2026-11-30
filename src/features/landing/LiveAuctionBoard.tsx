import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { jobsService } from '@/services/jobs'
import { CategoryIcon } from '@/components/icons/CategoryIcons'
import { Countdown } from '@/components/shared/Countdown'
import { Button } from '@/components/ui/Button'
import { formatRupiah } from '@/lib/format'
import { useInView } from '@/hooks/useInView'

export function LiveAuctionBoard() {
  const { ref, inView } = useInView(0.1)
  const { data } = useQuery({
    queryKey: ['landing-live-board'],
    queryFn: () => jobsService.getJobs({ per_page: 3, status: 'open' }),
    refetchInterval: 15_000,
    staleTime: 10_000,
  })

  const jobs = data?.data || []

  return (
    <section ref={ref} className="max-w-[1200px] mx-auto px-5 md:px-8">
      <div className="rounded-hero bg-ink text-paper p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-100">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-100 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-600" />
              </span>
              <span>Sedang berlangsung</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
              Papan Lelang Terbuka
            </h2>
            <p className="text-sm text-paper/70">
              Diperbarui otomatis setiap 15 detik. Klik baris untuk melihat detail atau menawar.
            </p>
          </div>
          <Link to="/jobs">
            <Button variant="secondary" size="sm" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
              Lihat semua lelang
            </Button>
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="p-6 rounded-card bg-white/5 border border-white/10 text-center text-sm text-paper/70">
            Belum ada lelang yang sedang terbuka saat ini.
          </div>
        ) : (
          <div className="divide-y divide-white/10 border border-white/10 rounded-card bg-white/[0.03] overflow-hidden">
            {jobs.map((job, idx) => (
              <Link
                key={job.id}
                to={`/jobs/${job.id}`}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.06] transition-all duration-500 motion-reduce:transition-none ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-field bg-white/10 flex items-center justify-center shrink-0">
                    <CategoryIcon categoryId={job.category_id} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="font-display font-bold text-base text-white truncate">
                      {job.title}
                    </p>
                    <div className="flex items-center gap-2.5 flex-wrap text-xs text-paper/70">
                      <span>{job.location}</span>
                      <span>·</span>
                      <span>{job.bids_count ?? 0} penawaran</span>
                      <span>·</span>
                      <Countdown endsAt={job.ends_at} />
                    </div>
                  </div>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="text-[11px] uppercase tracking-wider text-paper/60 block">
                    {job.current_lowest_amount ? 'Terendah saat ini' : 'Batas atas'}
                  </span>
                  <span className="font-display font-extrabold text-xl text-signal tabular-nums">
                    {job.current_lowest_amount
                      ? formatRupiah(job.current_lowest_amount)
                      : job.budget_max
                      ? formatRupiah(job.budget_max)
                      : 'Terbuka'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
