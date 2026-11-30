import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LandingImage } from '../../components/shared/LandingImage';

gsap.registerPlugin(ScrollTrigger);

interface WorkScene {
  step: string;
  chapterLabel: string;
  title: string;
  description: string;
  photoId: string;
  appId: string;
  bgColor: string;
}

const SCENES: WorkScene[] = [
  {
    step: '01',
    chapterLabel: 'Langkah pertama',
    title: 'Tulis',
    description:
      'Pencari Jasa memasang pekerjaan lengkap dengan rincian, tenggat, dan batas anggaran.',
    photoId: 'W1',
    appId: 'W1_APP',
    bgColor: '#F6F7F4',
  },
  {
    step: '02',
    chapterLabel: '02 Tawar',
    title: 'Tawar',
    description:
      'Vendor yang berminat mengajukan penawaran dan saling menurunkan harga secara terbuka.',
    photoId: 'W2',
    appId: 'W2_APP',
    bgColor: '#EEF2EC',
  },
  {
    step: '03',
    chapterLabel: '03 Pilih',
    title: 'Pilih',
    description:
      'Bandingkan penawaran terbaik, pilih satu pemenang, lalu setujui ringkasan kontrak.',
    photoId: 'W3',
    appId: 'W3_APP',
    bgColor: '#F6F7F4',
  },
  {
    step: '04',
    chapterLabel: '04 Kerjakan',
    title: 'Kerjakan',
    description:
      'Pekerjaan dikerjakan hingga selesai, lalu pembayaran manual dicatat dan dikonfirmasi.',
    photoId: 'W4',
    appId: 'W4_APP',
    bgColor: '#E9EFEA',
  },
];

export function HowItWorksHorizontal() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { desktop, mobile, reduced } = context.conditions ?? {};
          const panels = gsap.utils.toArray<HTMLElement>('[data-work-panel]', track);

          if (reduced) {
            gsap.set(panels, { opacity: 1, y: 0 });
            return;
          }

          if (desktop) {
            gsap.to(track, {
              x: () => -(track.scrollWidth - window.innerWidth),
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                pin: true,
                scrub: 0.8,
                end: () => `+=${track.scrollWidth - window.innerWidth}`,
                invalidateOnRefresh: true,
              },
            });
          } else if (mobile) {
            panels.forEach((panel) => {
              gsap.fromTo(
                panel,
                { opacity: 0, y: 28 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  ease: 'power3.out',
                  scrollTrigger: {
                    trigger: panel,
                    start: 'top 85%',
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
    <section
      ref={sectionRef}
      id="cara-kerja"
      className="relative overflow-hidden bg-[#F6F7F4] text-[#10241A]"
    >
      <div
        ref={trackRef}
        className="flex flex-col md:w-max md:flex-row"
      >
        {SCENES.map((scene) => (
          <div
            key={scene.step}
            data-work-panel
            style={{ backgroundColor: scene.bgColor }}
            className="flex w-full shrink-0 flex-col justify-center px-4 py-16 sm:px-8 md:h-screen md:w-screen md:px-12 lg:px-20"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left: Outlined giant number + copy */}
              <div className="space-y-4 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F7A4D]">
                  {scene.chapterLabel}
                </p>
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl font-extrabold leading-none text-transparent sm:text-8xl"
                    style={{ WebkitTextStroke: '2px #10241A' }}
                  >
                    {scene.step}
                  </span>
                  <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
                    {scene.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-[#3F4A44] sm:text-lg">
                  {scene.description}
                </p>
              </div>

              {/* Right: Process photo + App screenshot in device frame */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-[#D4DDD8] bg-white p-2 shadow-sm">
                  <LandingImage
                    assetId={scene.photoId}
                    className="w-full rounded-xl"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border-2 border-[#10241A]/15 bg-[#10241A] p-2 shadow-md">
                  <LandingImage
                    assetId={scene.appId}
                    className="w-full rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
