import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LandingImage } from '../../components/shared/LandingImage';

gsap.registerPlugin(ScrollTrigger);

const PROBLEM_SENTENCES = [
  'Tanya harga satu per satu.',
  'Bandingkan lewat chat.',
  'Kesepakatan hilang di tumpukan pesan.',
];

export function ProblemStory() {
  const sectionRef = useRef<HTMLElement>(null);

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
          const items = gsap.utils.toArray<HTMLElement>('[data-problem-item]', section);
          const strikes = gsap.utils.toArray<SVGPathElement>('[data-problem-strike]', section);
          const bubbles = gsap.utils.toArray<HTMLElement>('[data-chat-bubble]', section);

          if (reduced) {
            gsap.set(items, { opacity: 1, y: 0 });
            gsap.set(strikes, { strokeDashoffset: 0 });
            return;
          }

          strikes.forEach((path) => {
            const len = path.getTotalLength();
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          });

          if (desktop) {
            gsap.set(items, { opacity: 0.15, y: 24 });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: '+=180%',
                pin: true,
                scrub: 0.6,
              },
            });

            items.forEach((item, idx) => {
              const strike = strikes[idx];
              tl.to(item, { opacity: 1, y: 0, duration: 0.4 });
              if (strike) {
                tl.to(strike, { strokeDashoffset: 0, duration: 0.45 }, '<0.2');
              }
            });

            bubbles.forEach((bubble, idx) => {
              const dir = idx % 2 === 0 ? -1 : 1;
              tl.to(
                bubble,
                {
                  x: dir * (60 + idx * 25),
                  y: -40 - idx * 15,
                  rotation: dir * 12,
                  opacity: 0.25,
                  duration: 0.8,
                },
                0.2 + idx * 0.15,
              );
            });
          } else if (mobile) {
            items.forEach((item, idx) => {
              const strike = strikes[idx];
              gsap.fromTo(
                item,
                { opacity: 0, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                  },
                },
              );
              if (strike) {
                gsap.to(strike, {
                  strokeDashoffset: 0,
                  duration: 0.6,
                  delay: 0.2,
                  scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                  },
                });
              }
            });
          }
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="masalah"
      className="relative overflow-hidden bg-[#10241A] px-4 py-20 text-[#F6F7F4] sm:px-6 md:min-h-screen md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left: 3 Giant Sentences */}
        <div className="space-y-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C14E]">
            Masalah yang sering terjadi
          </p>

          <div className="space-y-8">
            {PROBLEM_SENTENCES.map((sentence, idx) => (
              <div key={sentence} data-problem-item className="relative">
                <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                  <span className="relative inline-block">
                    {sentence}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 24"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute left-0 top-1/2 h-4 w-full -translate-y-1/2"
                    >
                      <path
                        data-problem-strike
                        d={
                          idx === 0
                            ? 'M 4 14 Q 180 6, 396 13'
                            : idx === 1
                              ? 'M 4 10 Q 200 18, 396 9'
                              : 'M 4 13 Q 190 5, 396 14'
                        }
                        fill="none"
                        stroke="#F2C14E"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Messy chat bubbles + crumpled note photos */}
        <div className="relative lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div
                data-chat-bubble
                className="rounded-2xl border border-[#F6F7F4]/15 bg-[#193527] p-3 text-xs text-[#F6F7F4]/90 shadow-lg"
              >
                <p className="font-medium text-[#F2C14E]">Vendor A</p>
                <p className="mt-1">“Bisa kak, tapi DP dulu 70% ya, harga nyusul.”</p>
              </div>
              <LandingImage
                assetId="M1"
                className="w-full rounded-xl"
              />
            </div>

            <div className="space-y-4 pt-6">
              <div
                data-chat-bubble
                className="rounded-2xl border border-[#F6F7F4]/15 bg-[#193527] p-3 text-xs text-[#F6F7F4]/90 shadow-lg"
              >
                <p className="font-medium text-[#F2C14E]">Vendor B</p>
                <p className="mt-1">“Maaf baru balas, kemarin chat-nya ketumpuk.”</p>
              </div>
              <LandingImage
                assetId="M2"
                className="w-full rounded-xl"
              />
              <div
                data-chat-bubble
                className="rounded-2xl border border-[#F6F7F4]/15 bg-[#193527] p-3 text-xs text-[#F6F7F4]/90 shadow-lg"
              >
                <p className="font-medium text-[#F2C14E]">Catatan</p>
                <p className="mt-1">“Harga kemarin Rp1,4 jt atau Rp1,6 jt ya?”</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
