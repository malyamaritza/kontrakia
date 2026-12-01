import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LandingImage } from '@/components/shared/LandingImage';

gsap.registerPlugin(ScrollTrigger);

const REQUESTER_BENEFITS = [
  'Bandingkan banyak penawaran dalam satu halaman, tanpa chat satu per satu.',
  'Tetapkan batas anggaran atas dan pilih sendiri pemenang yang paling pas.',
  'Atur pembayaran penuh setelah selesai atau dengan uang muka (DP) yang disepakati.',
];

const VENDOR_BENEFITS = [
  'Akses pekerjaan nyata dari pencari jasa perorangan maupun badan usaha.',
  'Ajukan harga terbaik Anda dan pantau posisi penawaran secara transparan.',
  'Terima pembayaran langsung dari pencari jasa dengan pencatatan bukti yang jelas.',
];

export function ForWhomStory() {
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
          const { desktop, reduced } = context.conditions ?? {};
          const leftSide = section.querySelector<HTMLElement>('[data-split-left]');
          const rightSide = section.querySelector<HTMLElement>('[data-split-right]');
          const photos = gsap.utils.toArray<HTMLElement>('[data-split-photo]', section);

          if (reduced) {
            if (leftSide) gsap.set(leftSide, { x: 0, opacity: 1 });
            if (rightSide) gsap.set(rightSide, { x: 0, opacity: 1 });
            return;
          }

          if (desktop) {
            if (leftSide) {
              gsap.fromTo(
                leftSide,
                { x: -48, opacity: 0.3 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.8,
                  ease: 'power3.out',
                  scrollTrigger: { trigger: section, start: 'top 75%' },
                },
              );
            }
            if (rightSide) {
              gsap.fromTo(
                rightSide,
                { x: 48, opacity: 0.3 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.8,
                  ease: 'power3.out',
                  scrollTrigger: { trigger: section, start: 'top 75%' },
                },
              );
            }
            photos.forEach((photo) => {
              gsap.fromTo(
                photo,
                { y: -16 },
                {
                  y: 16,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                },
              );
            });
          }
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="untuk-siapa" className="overflow-hidden">
      <div className="grid md:grid-cols-2">
        {/* Left: Pencari Jasa (Hutan) */}
        <div
          data-split-left
          className="flex flex-col justify-between gap-8 bg-[#1F7A4D] px-6 py-16 text-[#F6F7F4] sm:px-10 lg:px-14 lg:py-24"
        >
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C14E]">
              Untuk Pencari Jasa
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Dapatkan harga terbaik tanpa repot menawar.
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-[#F6F7F4]/90 sm:text-base">
              {REQUESTER_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F2C14E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div>
              <Link
                to="/register?role=requester"
                className="inline-flex items-center justify-center rounded-xl bg-[#F2C14E] px-5 py-3 text-sm font-bold text-[#10241A] transition hover:brightness-95"
              >
                Daftar sebagai Pencari Jasa
              </Link>
            </div>
          </div>

          <div data-split-photo className="overflow-hidden rounded-2xl border border-[#F6F7F4]/20">
            <LandingImage assetId="U1" className="w-full" />
          </div>
        </div>

        {/* Right: Vendor (Anggur) */}
        <div
          data-split-right
          className="flex flex-col justify-between gap-8 bg-[#6B3FA0] px-6 py-16 text-[#F6F7F4] sm:px-10 lg:px-14 lg:py-24"
        >
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C14E]">
              Untuk Vendor
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Temukan pekerjaan nyata dan menangkan lewat kualitas.
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-[#F6F7F4]/90 sm:text-base">
              {VENDOR_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F2C14E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div>
              <Link
                to="/register?role=vendor"
                className="inline-flex items-center justify-center rounded-xl bg-[#F6F7F4] px-5 py-3 text-sm font-bold text-[#10241A] transition hover:brightness-95"
              >
                Daftar sebagai Vendor
              </Link>
            </div>
          </div>

          <div data-split-photo className="overflow-hidden rounded-2xl border border-[#F6F7F4]/20">
            <LandingImage assetId="U2" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
