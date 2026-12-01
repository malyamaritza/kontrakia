import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { formatRupiah } from '@/lib/format';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_SAMPLE = 1_250_000;

export function PaymentStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [dpPercent, setDpPercent] = useState(50);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { desktop, mobile, reduced } = context.conditions ?? {};
          const timelineLine = section.querySelector<SVGPathElement>('[data-pay-line]');
          const lockShackle = section.querySelector<SVGPathElement>('[data-lock-shackle]');
          const dpBar = section.querySelector<HTMLElement>('[data-dp-bar]');

          if (reduced) {
            setDpPercent(50);
            if (dpBar) gsap.set(dpBar, { width: '50%' });
            return;
          }

          if (timelineLine) {
            const len = timelineLine.getTotalLength();
            gsap.set(timelineLine, { strokeDasharray: len, strokeDashoffset: len });
          }

          if (desktop) {
            const progress = { pct: 30 };
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: '+=160%',
                pin: true,
                scrub: 0.6,
              },
            });

            if (timelineLine) {
              tl.to(timelineLine, { strokeDashoffset: 0, duration: 0.5 });
            }
            if (lockShackle) {
              tl.to(lockShackle, { y: -6, rotation: -18, transformOrigin: 'right bottom', duration: 0.3 }, '<0.35');
            }

            tl.to(progress, {
              pct: 70,
              duration: 0.8,
              ease: 'none',
              onUpdate: () => {
                const rounded = progress.pct < 40 ? 30 : progress.pct < 60 ? 50 : 70;
                setDpPercent(rounded);
                if (dpBar) {
                  dpBar.style.width = `${rounded}%`;
                }
              },
            });
          } else if (mobile) {
            if (timelineLine) {
              gsap.to(timelineLine, {
                strokeDashoffset: 0,
                duration: 0.9,
                scrollTrigger: { trigger: section, start: 'top 75%' },
              });
            }
            if (lockShackle) {
              gsap.to(lockShackle, {
                y: -5,
                rotation: -15,
                duration: 0.5,
                delay: 0.4,
                scrollTrigger: { trigger: section, start: 'top 75%' },
              });
            }
          }
        },
      );
    },
    { scope: sectionRef },
  );

  const dpAmount = Math.round((TOTAL_SAMPLE * dpPercent) / 100);
  const finalAmount = TOTAL_SAMPLE - dpAmount;

  return (
    <section
      ref={sectionRef}
      id="pembayaran"
      className="relative overflow-hidden bg-[#1F7A4D] px-4 py-20 text-[#F6F7F4] sm:px-6 md:flex md:min-h-screen md:items-center md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C14E]">
            05 Bayar
          </p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
            Dua cara membayar yang aman.
          </h2>
          <p className="text-sm leading-relaxed text-[#F6F7F4]/85 sm:text-base">
            Pembayaran dilakukan langsung antara Anda dan vendor. Aplikasi hanya mencatat bukti dan konfirmasinya.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Scene A: Bayar setelah selesai */}
          <div className="rounded-2xl border border-[#F6F7F4]/20 bg-[#165A38] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C14E]">
              Skema 1
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Bayar setelah selesai
            </h3>
            <p className="mt-2 text-sm text-[#F6F7F4]/80">
              Vendor mengerjakan pekerjaan sampai tuntas, Anda periksa hasilnya, lalu transfer penuh 100%.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <svg viewBox="0 0 220 24" className="h-6 flex-1" aria-hidden="true">
                <line x1="4" y1="12" x2="216" y2="12" stroke="rgba(246,247,244,0.2)" strokeWidth="4" strokeLinecap="round" />
                <path
                  data-pay-line
                  d="M 4 12 L 216 12"
                  fill="none"
                  stroke="#F2C14E"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <svg viewBox="0 0 36 36" className="h-10 w-10 shrink-0" aria-hidden="true">
                <path
                  data-lock-shackle
                  d="M11 16 V11 A7 7 0 0 1 25 11 V16"
                  fill="none"
                  stroke="#F2C14E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect x="8" y="16" width="20" height="15" rx="4" fill="#F6F7F4" />
                <circle cx="18" cy="23.5" r="2" fill="#10241A" />
              </svg>
            </div>
          </div>

          {/* Scene B: Atur DP sendiri */}
          <div className="rounded-2xl border border-[#F6F7F4]/20 bg-[#165A38] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C14E]">
              Skema 2
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Atur DP sendiri
            </h3>
            <p className="mt-2 text-sm text-[#F6F7F4]/80">
              Sepakati uang muka di awal, lalu lunasi sisanya setelah pekerjaan selesai.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex h-10 w-full overflow-hidden rounded-xl bg-[#10241A]/40">
                <div
                  data-dp-bar
                  style={{ width: `${dpPercent}%` }}
                  className="flex items-center justify-center bg-[#F2C14E] text-xs font-bold tabular-nums text-[#10241A] transition-[width] duration-200"
                >
                  DP {dpPercent}%
                </div>
                <div className="flex flex-1 items-center justify-center text-xs font-semibold tabular-nums text-[#F6F7F4]">
                  Pelunasan {100 - dpPercent}%
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-[#10241A]/30 p-3">
                  <p className="text-xs text-[#F6F7F4]/70">Uang muka (DP)</p>
                  <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#F2C14E]">
                    {formatRupiah(dpAmount)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#10241A]/30 p-3">
                  <p className="text-xs text-[#F6F7F4]/70">Pelunasan</p>
                  <p className="mt-1 font-display text-lg font-bold tabular-nums text-[#F6F7F4]">
                    {formatRupiah(finalAmount)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
