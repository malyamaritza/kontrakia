import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { APP_NAME } from '@/config/constants';
import { LandingImage } from '@/components/shared/LandingImage';

gsap.registerPlugin(ScrollTrigger);

export function ClosingStory() {
  const sectionRef = useRef<HTMLElement>(null);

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
          const stamp = section.querySelector<HTMLElement>('[data-closing-stamp]');
          const wordmark = section.querySelector<HTMLElement>('[data-closing-wordmark]');

          if (reduced) {
            if (stamp) gsap.set(stamp, { scale: 1, opacity: 1, rotation: -6 });
            if (wordmark) gsap.set(wordmark, { yPercent: 0, opacity: 1 });
            return;
          }

          if (stamp) {
            gsap.fromTo(
              stamp,
              { scale: 2.2, opacity: 0, rotation: -14 },
              {
                scale: 1,
                opacity: 1,
                rotation: -6,
                duration: 0.55,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 65%',
                },
              },
            );
          }

          if (wordmark) {
            gsap.fromTo(
              wordmark,
              { yPercent: 60, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: wordmark,
                  start: 'top 95%',
                },
              },
            );
          }
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="penutup"
      className="relative overflow-hidden bg-[#10241A] px-4 pt-20 pb-10 text-[#F6F7F4] sm:px-6 md:pt-28"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C14E]">
                06 Sepakat
              </p>
              <span
                data-closing-stamp
                className="inline-block rounded-lg border-2 border-[#F2C14E] px-3 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-[#F2C14E]"
              >
                Sepakat
              </span>
            </div>

            <h2 className="font-display text-5xl font-extrabold leading-[0.9] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
              Sepakat?
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-[#F6F7F4]/80 sm:text-lg">
              Pasang pekerjaan pertama Anda dalam hitungan menit, atau mulai ajukan penawaran terbaik hari ini.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-xl bg-[#F2C14E] px-6 py-3.5 text-sm font-bold text-[#10241A] transition hover:brightness-95"
              >
                Mulai sekarang
              </Link>
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center rounded-xl border border-[#F6F7F4]/25 px-6 py-3.5 text-sm font-semibold text-[#F6F7F4] transition hover:bg-[#F6F7F4]/10"
              >
                Lihat pekerjaan terbuka
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#F6F7F4]/15">
              <LandingImage assetId="C1" className="w-full" />
            </div>
          </div>
        </div>

        {/* Wordmark rising from bottom */}
        <div className="overflow-hidden border-t border-[#F6F7F4]/15 pt-8">
          <p
            data-closing-wordmark
            className="font-display text-5xl font-extrabold uppercase tracking-[-0.04em] text-[#F6F7F4]/15 sm:text-8xl lg:text-[9rem]"
          >
            {APP_NAME}
          </p>
        </div>
      </div>
    </section>
  );
}
