import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { TrackedLink } from '@/components/tracked-link';
import cloudA from '@/public/tasarim/cloud-a.png';
import cloudB from '@/public/tasarim/cloud-b.png';
import { Split } from './split';

// [sol %, üst %] — video üstünde yanıp sönen buzlu cam kareler
export const HERO_GLASS: [number, number][] = [
  [3, 64], [3, 71], [6.5, 71], [10, 71], [3, 78], [-1, 70],
  [45.5, 76], [49, 80], [49, 76], [52.5, 76],
  [86, 58], [86, 67], [82, 76], [89.5, 76], [86, 84]
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="home-hero relative h-[100svh] min-h-[560px] overflow-hidden bg-white md:h-screen md:min-h-[620px]"
    >
      {/* Bulutlar */}
      <div
        data-par="-60"
        className="cloud-l pointer-events-none absolute left-[-18vw] top-[6%] w-[70vw] md:left-[-5%] md:top-[-3%] md:w-[min(44vw,640px)]"
      >
        <Image src={cloudA} alt="" priority sizes="(max-width: 760px) 70vw, 640px" className="drift-a w-full" />
      </div>
      <div
        data-par="-90"
        className="cloud-r pointer-events-none absolute right-[-20vw] top-[10%] w-[66vw] md:right-[-6%] md:top-[2%] md:w-[min(42vw,620px)]"
      >
        <Image src={cloudB} alt="" priority sizes="(max-width: 760px) 66vw, 620px" className="drift-b w-full" />
      </div>

      {/* Başlık */}
      <div id="heroTitle" className="absolute inset-x-0 top-[22%] z-[6] flex flex-col items-center px-4 text-center md:top-[27%]">
        <Split
          as="h1"
          className="hero-title text-[clamp(34px,5.2vw,76px)] font-normal leading-[1.04] tracking-[-0.045em] text-ink"
        >
          Samsun Psikolog &amp;
          <br />
          <em>Aile Danışmanı</em>
        </Split>
        <div className="hero-sub mt-5 flex flex-col items-center gap-4">
          <p className="max-w-md text-sm leading-relaxed text-[#2b2e27] md:text-[15px]">
            Atakum&apos;da yüz yüze, Türkiye genelinde online psikolojik danışmanlık. Yetişkin, çift, aile ve
            çocuk-ergen alanlarında bilimsel temelli destek.
          </p>
          <TrackedLink
            href="/appointment"
            title="Hemen Randevu Al"
            event="click_appointment"
            eventSource="hero"
            className="btn"
          >
            Randevu Al
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>

      {/* Kiraz çiçeği vadisi videosu */}
      <div className="hero-media absolute inset-x-0 bottom-0 z-[2] h-[66%] [mask-image:linear-gradient(to_bottom,transparent_0,#000_14%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0,#000_14%)] md:h-[72%] md:[mask-image:linear-gradient(to_bottom,transparent_0,#000_22%)] md:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0,#000_22%)]">
        <video
          id="heroVideo"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/_next/image?url=%2Ftasarim%2Fhero-poster.png&w=1920&q=75"
          src="/tasarim/hero.mp4"
          aria-hidden="true"
          className="h-full w-full origin-bottom scale-[1.12] object-cover object-[38%_100%] md:scale-100 md:object-[center_70%]"
        />
      </div>

      {/* Buzlu cam kareler */}
      <div id="heroGlass" aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
        {HERO_GLASS.map(([x, y], i) => {
          const center = x > 40 && x < 60;
          return (
            <span
              key={i}
              className={`glass ${i % 2 === 1 ? 'hidden md:block' : ''}`}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: center ? 'clamp(28px,3.4vw,44px)' : 'clamp(36px,5.4vw,74px)'
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
