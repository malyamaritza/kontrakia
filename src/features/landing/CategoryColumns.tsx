import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LandingImage } from '../../components/shared/LandingImage';

gsap.registerPlugin(ScrollTrigger);

interface CategoryItem {
  assetId: string;
  name: string;
  col: 0 | 1 | 2;
}

const CATEGORY_ITEMS: CategoryItem[] = [
  { assetId: 'K1', name: 'Katering & Konsumsi', col: 0 },
  { assetId: 'K2', name: 'Jahit & Konveksi', col: 1 },
  { assetId: 'K3', name: 'Laundry & Setrika', col: 2 },
  { assetId: 'K4', name: 'Desain & Percetakan', col: 0 },
  { assetId: 'K5', name: 'Kebersihan & Pindahan', col: 1 },
  { assetId: 'K6', name: 'Dokumentasi & Acara', col: 2 },
  { assetId: 'K7', name: 'Perbaikan & Tukang', col: 0 },
  { assetId: 'K8', name: 'Logistik & Kurir', col: 1 },
  { assetId: 'K9', name: 'Jasa Harian Lainnya', col: 2 },
];

export function CategoryColumns() {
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
          const cols = gsap.utils.toArray<HTMLElement>('[data-cat-col]', section);
          const cards = gsap.utils.toArray<HTMLElement>('[data-cat-card]', section);

          if (reduced) {
            gsap.set(cols, { y: 0 });
            gsap.set(cards, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
            return;
          }

          cards.forEach((card) => {
            gsap.fromTo(
              card,
              { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.7 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 88%',
                },
              },
            );
          });

          if (desktop) {
            cols.forEach((col, idx) => {
              const yOffset = idx === 1 ? 64 : -64;
              gsap.fromTo(
                col,
                { y: -yOffset / 2 },
                {
                  y: yOffset / 2,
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
          } else if (mobile) {
            cols.forEach((col, idx) => {
              const yOffset = idx % 2 === 1 ? 20 : -20;
              gsap.fromTo(
                col,
                { y: -yOffset / 2 },
                {
                  y: yOffset / 2,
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

  const columns = [0, 1, 2].map((colIdx) =>
    CATEGORY_ITEMS.filter((item) => item.col === colIdx),
  );

  return (
    <section
      ref={sectionRef}
      id="kategori"
      className="relative overflow-hidden bg-[#F6F7F4] px-4 py-20 text-[#10241A] sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F7A4D]">
              Kategori Pekerjaan
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
              Jasa apa saja?
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#3F4A44] sm:text-base">
            Dari kebutuhan harian rumah tangga sampai operasional acara dan usaha kecil.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {columns.map((items, colIdx) => (
            <div
              key={colIdx}
              data-cat-col
              className={`space-y-4 md:space-y-6 ${colIdx === 1 ? 'md:pt-12' : ''} ${
                colIdx === 2 ? 'col-span-2 grid grid-cols-2 gap-4 space-y-0 md:col-span-1 md:block md:space-y-6' : ''
              }`}
            >
              {items.map((item) => (
                <div
                  key={item.assetId}
                  data-cat-card
                  className="group overflow-hidden rounded-2xl border border-[#D4DDD8] bg-white p-2.5 shadow-sm"
                >
                  <LandingImage
                    assetId={item.assetId}
                    className="w-full rounded-xl"
                  />
                  <p className="mt-3 px-1 font-display text-base font-bold tracking-tight text-[#10241A] sm:text-lg">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
