'use client';

import { Instagram, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';

/** Görünür olunca üç nokta birleşip logo işaretine dönüşür, çevresine halka çizilir. */
function AnimatedLogo() {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const ease = 'cubic-bezier(.65,0,.35,1)';
  // Her noktanın (27, 50) noktasına kayması
  const dots = [
    { cx: 22, dx: 5, fade: false },
    { cx: 40, dx: -13, fade: true },
    { cx: 58, dx: -31, fade: true }
  ];

  return (
    <svg ref={ref} viewBox="0 0 80 80" className="h-[72px] w-[72px] overflow-visible" role="img" aria-label="Lokman Yılmaz">
      <circle
        cx="40"
        cy="40"
        r="37"
        fill="none"
        stroke="#111"
        strokeWidth="2.4"
        strokeDasharray="233"
        strokeDashoffset={on ? 0 : 233}
        transform="rotate(-90 40 40)"
        style={{ transition: `stroke-dashoffset .9s ${ease} 1.3s` }}
      />
      {dots.map((d, i) => (
        <circle
          key={d.cx}
          cx={d.cx}
          cy="40"
          r={on && i === 0 ? 5.5 : 4.5}
          fill="#111"
          style={{
            transform: on ? `translate(${d.dx}px, 10px)` : 'none',
            opacity: on && d.fade ? 0 : 1,
            transition: `transform .45s ${ease} ${0.1 + i * 0.06}s, opacity .1s linear .6s, r .4s cubic-bezier(.34,1.8,.64,1) .7s`
          }}
        />
      ))}
      <path
        d="M33 53 43 31 56 53"
        fill="none"
        stroke="#111"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="60"
        strokeDashoffset={on ? 0 : 60}
        style={{ transition: `stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1) .7s` }}
      />
    </svg>
  );
}

const QUICK_LINKS = [
  { href: '/hakkimda', label: 'Hakkımda', title: 'Hakkımda Detaylı Bilgi' },
  { href: '/hizmetler', label: 'Hizmetler', title: 'Verilen Psikolojik Danışmanlık Hizmetleri' },
  { href: '/blog', label: 'Blog', title: 'Psikoloji Blog Yazıları' },
  { href: '/galeri', label: 'Galeri', title: 'Fotoğraf Galerisi' },
  { href: '/sss', label: 'SSS', title: 'Sıkça Sorulan Sorular' },
  { href: '/appointment', label: 'Randevu Al', title: 'Online veya Yüz Yüze Randevu Al' }
];

const REGION_LINKS = [
  { href: '/samsun-psikolog', label: 'Samsun Psikolog', title: 'Samsun Psikolog Hizmetleri' },
  { href: '/atakum-psikolog', label: 'Atakum Psikolog', title: 'Atakum Psikolog Hizmetleri' },
  { href: '/samsun-cocuk-psikologu', label: 'Samsun Çocuk Psikoloğu', title: 'Samsun Çocuk Psikoloğu Hizmetleri' },
  { href: '/atakum-aile-danismani', label: 'Atakum Aile Danışmanı', title: 'Atakum Aile Danışmanı Hizmetleri' }
];

export default function Footer() {
  const { trackInstagramClick, trackEmailClick, trackPhoneClick } = useAnalytics();
  const iconLink =
    'flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-lime';

  return (
    <footer className="bg-lime text-[#1d240c]">
      <div className="container px-4 pb-6 pt-14 md:px-[4vw]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <AnimatedLogo />
            <p className="mt-5 font-display text-3xl leading-tight text-ink">
              Uzm. Psk. Lokman Yılmaz
            </p>
            <p className="mt-1 text-sm text-ink/60">Psikolog &amp; Aile Danışmanı</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Bilimsel temelli yaklaşımlarla güvenli, empatik ve gizliliğe dayalı profesyonel destek.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href="https://www.instagram.com/psikologlokmanyilmaz/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram Hesabımız"
                aria-label="Instagram"
                className={iconLink}
                onClick={() => trackInstagramClick('footer')}
              >
                <Instagram className="h-[18px] w-[18px]" />
              </a>
              <a
                href="mailto:psk.lokmanylmz@gmail.com"
                title="E-posta Gönderin"
                aria-label="E-posta"
                className={iconLink}
                onClick={() => trackEmailClick('footer')}
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
              <a
                href="tel:+905448322091"
                title="Arayın"
                aria-label="Telefon"
                className={iconLink}
                onClick={() => trackPhoneClick('footer')}
              >
                <Phone className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">Hızlı linkler</h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} title={l.title} className="underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">Hizmet bölgeleri</h3>
            <ul className="space-y-2.5 text-sm">
              {REGION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} title={l.title} className="underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink/60">İlkadım, Canik, Bafra ve tüm Samsun ilçeleri</p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">İletişim</h3>
            <address className="space-y-2.5 text-sm not-italic">
              <p>
                Cumhuriyet Mah. 93. Sokak No:21 Daire 12
                <br />
                Atakum, Samsun
              </p>
              <a
                href="tel:+905448322091"
                title="Arayın: +90 544 832 20 91"
                className="block underline-offset-4 hover:underline"
                onClick={() => trackPhoneClick('footer')}
              >
                +90 (544) 832 20 91
              </a>
              <a
                href="mailto:psk.lokmanylmz@gmail.com"
                title="E-posta: psk.lokmanylmz@gmail.com"
                className="block underline-offset-4 hover:underline"
                onClick={() => trackEmailClick('footer')}
              >
                psk.lokmanylmz@gmail.com
              </a>
            </address>
            <div className="mt-5 rounded-2xl bg-white/40 p-4">
              <div className="flex items-center justify-between text-sm">
                <span>Her gün</span>
                <span className="font-semibold text-ink">10:00 – 21:00</span>
              </div>
              <p className="mt-1 text-xs text-ink/60">Yüz yüze ve Türkiye geneli online görüşme</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ink/15 pt-6">
          <p className="mx-auto mb-6 max-w-5xl text-center text-[11px] leading-relaxed text-ink/60">
            Sitemizde yer alan bilgiler bilgilendirme amaçlı olup tıbbi teşhis, tanı veya tedavi niteliği taşımaz.
            Merkezimizde Aile ve Sosyal Hizmetler Bakanlığı mevzuatı çerçevesinde aile ve bireysel danışmanlık hizmeti
            sunulmakta; klinik/tıbbi müdahale gerektiren durumlarda ilgili hekimlere ve hastanelere yönlendirme
            yapılmaktadır.
          </p>
          <div className="flex flex-col items-center justify-between gap-3 text-[11px] text-[#2a330f] md:flex-row">
            <p>© {new Date().getFullYear()} Uzm. Psk. Lokman Yılmaz. Tüm hakları saklıdır.</p>
            <Link href="/privacy" title="Gizlilik Politikası Sayfamız" className="underline-offset-4 hover:underline">
              Gizlilik Politikası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
