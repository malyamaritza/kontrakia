import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { jobsService } from '@/services/jobs';
import { Countdown } from '@/components/shared/Countdown';
import { formatRupiah } from '@/lib/format';
import { LandingImage } from '@/components/shared/LandingImage';

gsap.registerPlugin(ScrollTrigger);

const ROW_BG_ASSETS = ['K1', 'K2', 'K3'];

export function AuctionBoardStory() {
  const sectionRef = useRef<HTMLElement>(null);

  const { data } = useQuery({
    queryKey: ['landing-live-board'],
    queryFn: () => jobsService.getJobs({ per_page: 3, status: 'open' }),
    refetchInterval: 15_000,
    staleTime: 10_000,
  });

  const jobs = data?.data || [];

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { reduced } = context.conditions ?? {};
          const rows = gsap.utils.toArray<HTMLElement>('[data-board-row]', section);
          const prices = gsap.utils.toArray<HTMLElement>('[data-board-price]', section);

          if (reduced) {
            gsap.set(rows, { opacity: 1, y: 0 });
            return;
          }

          if (rows.length > 0) {
            gsap.fromTo(
              rows,
              { opacity: 0, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 75%',
                },
              },
            );
          }

          prices.forEach((el) => {
            const target = Number(el.dataset.target || 0);
            if (!target) return;
            const counter = { val: Math.round(target * 1.15) };
            gsap.to(counter, {
              val: target,
              duration: 1.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
              },
              onUpdate: () => {
                el.textContent = formatRupiah(Math.round(counter.val));
              },
            });
          });
        },
      );
    },
    { scope: sectionRef, dependencies: [jobs.length] },
  );

  return (
    <section
      ref={sectionRef}
      id="papan-lelang"
      className="relative overflow-hidden bg-[#10241A] py-20 text-[#F6F7F4] md:py-28"
    >
      {/* Moving ribbon */}
      <div className="mb-10 overflow-hidden border-y border-[#F6F7F4]/10 py-3">
        <div className="flex w-max animate-marquee gap-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#F2C14E]">
          <span>Sedang berlangsung</span>
          <span>•</span>
          <span>Lelang terbuka hari ini</span>
          <span>•</span>
          <span>Sedang berlangsung</span>
          <span>•</span>
          <span>Lelang terbuka hari ini</span>
          <span>•</span>
          <span>Sedang berlangsung</span>
          <span>•</span>
          <span>Lelang terbuka hari ini</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C14E]">
              Papan Lelang
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Sedang berlangsung
            </h2>
          </div>
          <Link
            to="/jobs"
            className="inline-flex items-center justify-center rounded-xl border border-[#F6F7F4]/25 px-5 py-2.5 text-sm font-semibold text-[#F6F7F4] transition hover:bg-[#F6F7F4]/10"
          >
            Lihat semua lelang
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-[#F6F7F4]/15 bg-[#193527]/60 p-8 text-center text-sm text-[#F6F7F4]/75">
            Belum ada lelang terbuka saat ini.
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job, idx) => {
              const lowestBid = job.current_lowest_amount ?? job.budget_max ?? 0;
              return (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  data-board-row
                  className="group relative block overflow-hidden rounded-2xl border border-[#F6F7F4]/15 bg-[#163023] p-5 transition hover:border-[#F2C14E]/60 sm:p-6"
                >
                  {/* Subtle dark background photo */}
                  <div className="pointer-events-none absolute inset-0 opacity-15 transition-opacity group-hover:opacity-25">
                    <LandingImage
                      assetId={ROW_BG_ASSETS[idx % ROW_BG_ASSETS.length]}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#F2C14E]">
                        {job.category?.name ?? 'Jasa Harian'} · {job.bids_count ?? 0} penawar
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#F6F7F4] sm:text-2xl">
                        {job.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 sm:justify-end">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#F6F7F4]/65">
                          Penawaran terendah
                        </p>
                        <p
                          data-board-price
                          data-target={lowestBid}
                          className="font-display text-2xl font-bold tabular-nums text-[#F2C14E]"
                        >
                          {formatRupiah(lowestBid)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#10241A]/80 px-3 py-2 text-xs font-medium tabular-nums text-[#F6F7F4]">
                        <Countdown endsAt={job.ends_at} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
