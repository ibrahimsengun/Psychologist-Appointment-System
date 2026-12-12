'use client';

import gsap from 'gsap';
import { Instagram, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';

/** Görünür olunca üç nokta zıplar, birleşip logo işaretine dönüşür ve çevresine halka çizilir. */
function AnimatedLogo() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const dots = svg.querySelectorAll<SVGCircleElement>('.fdot');
    const mark = svg.querySelector('#fMark');
    const ring = svg.querySelector('#fRing');

    const finalState = () => {
      gsap.set(dots, { attr: { cx: 27, cy: 50 } });
      gsap.set([dots[1], dots[2]], { opacity: 0 });
      gsap.set(dots[0], { attr: { r: 5.5 } });
      gsap.set([mark, ring], { strokeDashoffset: 0 });
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finalState();
      return;
    }

    let tl: gsap.core.Timeline | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        tl = gsap
          .timeline()
          .to(dots, { y: -8, duration: 0.25, stagger: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' })
          .to(dots, { attr: { cx: 27, cy: 50 }, y: 0, duration: 0.45, ease: 'power3.inOut' })
          .to([dots[1], dots[2]], { opacity: 0, duration: 0.1 })
          .to(mark, { strokeDashoffset: 0, duration: 0.6, ease: 'power3.out' }, '-=.05')
          .to(dots[0], { attr: { r: 5.5 }, duration: 0.6, ease: 'back.out(3)' }, '<')
          .to(ring, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, '-=.3');
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(svg);
    return () => {
      observer.disconnect();
      tl?.kill();
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 80 80" className="h-[72px] w-[72px] overflow-visible" role="img" aria-label="Lokman Yılmaz">
      <circle
        id="fRing"
        cx="40"
        cy="40"
        r="37"
        fill="none"
        stroke="#111"
        strokeWidth="2.4"
        strokeDasharray="233"
        strokeDashoffset="233"
        transform="rotate(-90 40 40)"
      />
      <circle className="fdot" cx="22" cy="40" r="4.5" fill="#111" />
      <circle className="fdot" cx="40" cy="40" r="4.5" fill="#111" />
      <circle className="fdot" cx="58" cy="40" r="4.5" fill="#111" />
      <path
        id="fMark"
        d="M33 53 43 31 56 53"
        fill="none"
        stroke="#111"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="60"
        strokeDashoffset="60"
      />
    </svg>
  );
}

const LINKS = [
  { href: '/hakkimda', label: 'Hakkımda', title: 'Hakkımda Detaylı Bilgi' },
  { href: '/hizmetler', label: 'Hizmetler', title: 'Verilen Psikolojik Danışmanlık Hizmetleri' },
  { href: '/blog', label: 'Blog', title: 'Psikoloji Blog Yazıları' },
  { href: '/galeri', label: 'Galeri', title: 'Fotoğraf Galerisi' },
  { href: '/sss', label: 'SSS', title: 'Sıkça Sorulan Sorular' },
  { href: '/appointment', label: 'Randevu Al', title: 'Online veya Yüz Yüze Randevu Al' },
  { href: '/privacy', label: 'Gizlilik', title: 'Gizlilik Politikası Sayfamız' }
];

const REGION_LINKS = [
  { href: '/samsun-psikolog', label: 'Samsun Psikolog', title: 'Samsun Psikolog Hizmetleri' },
  { href: '/atakum-psikolog', label: 'Atakum Psikolog', title: 'Atakum Psikolog Hizmetleri' },
  { href: '/samsun-cocuk-psikologu', label: 'Samsun Çocuk Psikoloğu', title: 'Samsun Çocuk Psikoloğu Hizmetleri' },
  { href: '/atakum-aile-danismani', label: 'Atakum Aile Danışmanı', title: 'Atakum Aile Danışmanı Hizmetleri' }
];

export default function Footer() {
  const { trackInstagramClick, trackEmailClick, trackPhoneClick } = useAnalytics();

  return (
    <footer
      id="footer"
      className="grid grid-cols-1 items-center justify-items-center gap-y-[22px] bg-lime px-[4vw] pb-[22px] pt-[34px] text-[13px] text-[#1d240c] md:grid-cols-[1fr_auto_1fr] md:justify-items-stretch"
    >
      <Link href="/" title="Ana Sayfaya Dön" className="flex items-center gap-3">
        <AnimatedLogo />
        <span className="leading-tight">
          <span className="block whitespace-nowrap text-[17px] font-medium tracking-[-0.03em] text-ink">Uzm. Psk. Lokman Yılmaz</span>
          <span className="block text-[12px]">Psikolog &amp; Aile Danışmanı</span>
        </span>
      </Link>

      <nav className="flex flex-wrap justify-center gap-x-[18px] gap-y-2 md:gap-6" aria-label="Alt menü">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} title={l.title} className="underline-offset-4 hover:underline">
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex gap-4 md:justify-self-end">
        <a
          href="https://www.instagram.com/psikologlokmanyilmaz/"
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram Hesabımız"
          aria-label="Instagram"
          onClick={() => trackInstagramClick('footer')}
        >
          <Instagram className="h-[18px] w-[18px]" />
        </a>
        <a href="mailto:psk.lokmanylmz@gmail.com" title="E-posta Gönderin" aria-label="E-posta" onClick={() => trackEmailClick('footer')}>
          <Mail className="h-[18px] w-[18px]" />
        </a>
        <a href="tel:+905448322091" title="Arayın" aria-label="Telefon" onClick={() => trackPhoneClick('footer')}>
          <Phone className="h-[18px] w-[18px]" />
        </a>
      </div>

      <div className="flex flex-col items-center gap-2 border-t border-[#1d240c]/15 pt-5 text-center text-[12px] md:col-span-3">
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1" aria-label="Hizmet bölgeleri">
          {REGION_LINKS.map((l) => (
            <Link key={l.href} href={l.href} title={l.title} className="underline-offset-4 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <p>
          Cumhuriyet Mah. 93. Sokak No:21 Daire 12, Atakum, Samsun ·{' '}
          <a href="tel:+905448322091" className="hover:underline" onClick={() => trackPhoneClick('footer')}>
            +90 (544) 832 20 91
          </a>{' '}
          · Her gün 10:00–21:00
        </p>
        <p className="mt-2 max-w-4xl text-[11px] leading-relaxed text-[#2a330f]/80">
          Sitemizde yer alan bilgiler bilgilendirme amaçlı olup tıbbi teşhis, tanı veya tedavi niteliği taşımaz.
          Merkezimizde Aile ve Sosyal Hizmetler Bakanlığı mevzuatı çerçevesinde aile ve bireysel danışmanlık hizmeti
          sunulmakta; klinik/tıbbi müdahale gerektiren durumlarda ilgili hekimlere ve hastanelere yönlendirme
          yapılmaktadır.
        </p>
      </div>

      <p className="text-center text-[11px] text-[#2a330f] md:col-span-3">
        © {new Date().getFullYear()} Uzm. Psk. Lokman Yılmaz. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
