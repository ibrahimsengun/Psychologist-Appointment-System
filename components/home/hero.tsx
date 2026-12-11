import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin, Video } from 'lucide-react';
import { TrackedLink } from '@/components/tracked-link';
import { GridSquares } from './grid-squares';

const PORTRAIT =
  'https://amajmmkliepackibyxqe.supabase.co/storage/v1/object/public/blog-images/WhatsApp%20Image%202026-04-05%20at%2013.58.05.jpeg';

// [sol %, üst %, boyut] — portrenin çevresinde süzülen buzlu cam kareler
const GLASS_SQUARES: [number, number, 'sm' | 'lg'][] = [
  [4, 58, 'lg'],
  [4, 70, 'lg'],
  [9.5, 70, 'lg'],
  [4, 82, 'lg'],
  [26, 76, 'sm'],
  [70, 62, 'sm'],
  [88, 56, 'lg'],
  [88, 68, 'lg'],
  [82.5, 80, 'lg'],
  [93.5, 80, 'lg']
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-16 md:pb-24">
      <GridSquares count={22} seed={3} />

      {/* Yumuşak bulut lekeleri */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
        <div className="soft-cloud drift-a -left-[8%] -top-[6%] h-[340px] w-[min(48vw,640px)] bg-blush/50" />
        <div className="soft-cloud drift-b -right-[8%] top-[2%] h-[300px] w-[min(44vw,600px)] bg-pill" />
        <div className="soft-cloud drift-a bottom-[8%] left-1/2 h-[360px] w-[min(70vw,900px)] -translate-x-1/2 bg-lime/25" />
      </div>

      {/* Buzlu cam kareler */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] hidden md:block">
        {GLASS_SQUARES.map(([x, y, size], i) => (
          <span
            key={i}
            className="glass-square"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: size === 'sm' ? 'clamp(28px,3.4vw,44px)' : 'clamp(36px,5.4vw,74px)',
              animationDelay: `${(i * 0.7) % 4}s`,
              animationDuration: `${4 + (i % 3)}s`
            }}
          />
        ))}
      </div>

      <div className="container relative z-10 flex flex-col items-center px-4 pt-10 text-center md:pt-16">
        <span className="pill-tag">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-olive" />
          Samsun · Atakum · Online
        </span>

        <h1 className="mt-6 font-display text-[clamp(46px,7.4vw,112px)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
          Samsun Psikolog
          <br />
          <span className="text-ink/40">&amp;</span> <em className="italic text-olive">Aile Danışmanı</em>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/70 md:text-lg">
          Samsun&apos;un Atakum, İlkadım, Canik ve tüm ilçelerinde yetişkin, çocuk ve aile danışmanlığı
          alanlarında bilimsel temelli, güvenli ve empatik psikolojik destek.{' '}
          <span className="font-medium text-ink">Yüz yüze ve online</span> danışmanlık.
        </p>

        {/* Randevu çağrısı: e-posta kutusu görünümünde cam hap */}
        <TrackedLink
          href="/appointment"
          title="Hemen Randevu Al"
          event="click_appointment"
          eventSource="hero"
          className="frost group mt-8 flex w-full max-w-md items-center gap-3 rounded-full py-2 pl-6 pr-2 text-left transition-shadow hover:shadow-lg"
        >
          <CalendarDays className="h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
          <span className="flex-1 text-sm text-ink/60 md:text-base">Size uygun bir saat seçin</span>
          <span className="btn-olive h-11 w-11 shrink-0 rounded-full p-0 md:w-auto md:px-5">
            <span className="hidden text-sm md:inline">Randevu Al</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </TrackedLink>

        <Link
          href="#hakkimda"
          title="Hakkımda Daha Fazla Bilgi"
          className="mt-4 text-sm font-medium text-ink/60 underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Önce beni tanıyın ↓
        </Link>

        {/* Portre ve bilgi kartları */}
        <div className="relative mt-12 w-full max-w-[420px] md:mt-16">
          <div className="relative overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(30,45,5,0.45)]">
            <Image
              src={PORTRAIT}
              alt="Samsun Psikolog Uzman Psk. Lokman Yılmaz"
              width={550}
              height={700}
              sizes="(max-width: 768px) 90vw, 420px"
              className="h-auto w-full object-cover"
              priority
              fetchPriority="high"
              quality={75}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>

          <div className="frost absolute -left-6 bottom-10 hidden items-center gap-3 rounded-2xl p-3 pr-5 text-left md:-left-40 md:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pill text-olive">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">Atakum, Samsun</span>
              <span className="block text-xs text-ink/60">Yüz yüze görüşme</span>
            </span>
          </div>

          <div className="frost absolute -right-6 top-10 hidden items-center gap-3 rounded-2xl p-3 pr-5 text-left md:-right-44 md:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pill text-olive">
              <Video className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">Online danışmanlık</span>
              <span className="block text-xs text-ink/60">Türkiye geneli</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
