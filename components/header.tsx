'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';
import { getAdminEmail } from '@/actions/auth-actions';

const NAV_LINKS = [
  { href: '/hakkimda', label: 'Hakkımda', title: 'Hakkımda Detaylı Bilgi' },
  { href: '/hizmetler', label: 'Hizmetler', title: 'Verilen Psikolojik Danışmanlık Hizmetleri' },
  { href: '/blog', label: 'Blog', title: 'Psikoloji Blog Yazıları ve Makaleler' },
  { href: '/galeri', label: 'Galeri', title: 'Fotoğraf Galerisi' },
  { href: '/soru-sor', label: 'Soru Sor', title: 'Psikoloğa Anonim Soru Sorun' },
  { href: '/contact', label: 'İletişim', title: 'İletişim Bilgileri ve Formu' }
];

/** Logo işareti: bir nokta ve yumuşak bir kemer (danışan ve destek). */
function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 22" className={className} aria-hidden="true">
      <circle cx="4" cy="17" r="3.6" fill="currentColor" />
      <path
        d="M10.5 18.5 16.8 5.2 25.5 18.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const pathname = usePathname();
  const { trackAppointmentClick, trackContactClick } = useAnalytics();

  // Admin şeridi istemcide yüklenir; böylece public sayfalar statik kalır.
  // Supabase oturum çerezi yoksa (normal ziyaretçi) sunucuya hiç istek atılmaz.
  useEffect(() => {
    if (!/(?:^|;\s*)sb-[^=]+-auth-token/.test(document.cookie)) return;
    getAdminEmail().then(setAdminEmail).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {adminEmail && (
        <div className="bg-ink text-white">
          <div className="container flex items-center justify-between py-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime"></span>
              <span className="font-medium">Admin Modu</span>
              <span className="hidden opacity-60 sm:inline">— {adminEmail}</span>
            </div>
            <Link href="/admin" className="opacity-80 transition-opacity hover:underline hover:opacity-100">
              Panele Git →
            </Link>
          </div>
        </div>
      )}

      <div className="px-3 pt-3 md:pt-5">
        <div
          className={`mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full bg-white/90 py-1.5 pl-4 pr-1.5 backdrop-blur-md transition-shadow duration-300 md:pl-5 ${
            scrolled || isOpen
              ? 'shadow-[0_0_0_1px_rgba(0,0,0,.06),0_10px_30px_rgba(0,0,0,.08)]'
              : 'shadow-[0_0_0_1px_rgba(0,0,0,.05),0_6px_18px_rgba(0,0,0,.05)]'
          }`}
        >
          <Link href="/" title="Ana Sayfaya Dön" className="flex min-w-0 items-center gap-2 text-ink">
            <Mark className="h-5 w-7 shrink-0 text-olive" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-semibold tracking-[-0.03em]">
                <span className="hidden sm:inline">Uzm. Psk. </span>Lokman Yılmaz
              </span>
              <span className="hidden text-[11px] text-ink/50 sm:block">Psikolog &amp; Aile Danışmanı</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  title={link.title}
                  aria-current={active ? 'page' : undefined}
                  onClick={link.href === '/contact' ? () => trackContactClick('header') : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    active ? 'bg-pill text-ink' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/appointment"
              title="Online veya Yüz Yüze Randevu Al"
              onClick={() => trackAppointmentClick('header')}
              className="btn-olive h-10 px-4 text-[13px] md:px-5"
            >
              Randevu Al
              <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-pill lg:hidden"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Menü</span>
            </button>
          </div>
        </div>

        {/* Mobil menü */}
        <div
          id="mobile-menu"
          className={`mx-auto max-w-5xl overflow-hidden transition-all duration-300 ease-out lg:hidden ${
            isOpen ? 'mt-2 max-h-[480px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
          }`}
        >
          <nav className="frost rounded-[26px] bg-white/90 p-2" aria-label="Mobil menü">
            <Link href="/" title="Ana Sayfa" className="block rounded-2xl px-4 py-3 text-ink transition-colors hover:bg-pill">
              Ana Sayfa
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                title={link.title}
                onClick={link.href === '/contact' ? () => trackContactClick('header_mobile') : undefined}
                className="block rounded-2xl px-4 py-3 text-ink transition-colors hover:bg-pill"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
