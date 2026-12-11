import { CalendarDays, Mail, MapPin, Phone } from 'lucide-react';
import { TrackedAnchor } from '@/components/tracked-anchor';
import { TrackedLink } from '@/components/tracked-link';
import { Petals } from './petals';
import { Reveal } from './reveal';

export default function CtaContact() {
  return (
    <section id="iletisim" className="relative scroll-mt-24 overflow-hidden bg-white">
      {/* Gece manzarası etkisi: koyu maviden zeytine geçen degrade */}
      <div className="relative min-h-[760px] pt-24 md:min-h-[820px] md:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[82%] bg-[radial-gradient(ellipse_at_70%_20%,#3b4f7a_0%,#1b2440_45%,#0e1424_100%)] [mask-image:linear-gradient(to_bottom,transparent_0,#000_24%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0,#000_24%)]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[82%]">
          <div className="absolute right-[18%] top-[22%] h-16 w-16 rounded-full bg-[#f3f1de] shadow-[0_0_80px_30px_rgba(243,241,222,0.35)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#141c10] to-transparent" />
        </div>
        <Petals />

        <Reveal
          y={80}
          blur={10}
          className="relative z-[4] mx-auto w-[min(720px,calc(100%-32px))] rounded-[26px] border border-white/70 bg-[linear-gradient(to_bottom,rgba(255,255,255,.96)_0%,rgba(255,255,255,.8)_40%,rgba(255,255,255,.18)_100%)] px-6 pb-12 pt-11 text-center shadow-[0_30px_60px_rgba(10,20,60,.18)] backdrop-blur-[16px] md:px-10"
        >
          <span className="pill-tag">İletişime geçin</span>
          <h2 className="mb-3 mt-4 font-display text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] tracking-[-0.03em] text-ink">
            Size nasıl <em className="italic text-olive">yardımcı</em> olabilirim?
          </h2>
          <p className="mx-auto mb-7 max-w-md text-[15px] text-[#1d2230]">
            Profesyonel psikolojik destek için randevu alın veya sorularınız için bana ulaşın.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedLink
              href="/appointment"
              title="Hemen Randevu Al"
              event="click_appointment"
              eventSource="contact_section"
              className="btn-olive h-12 px-7 text-sm"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Randevu Al
            </TrackedLink>
            <TrackedLink
              href="/contact"
              title="İletişim Formuna Git"
              event="click_contact"
              eventSource="contact_section"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/10 bg-white/70 px-7 text-sm font-semibold text-ink transition-colors hover:bg-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Bana Ulaşın
            </TrackedLink>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-[1fr_1.35fr_1fr]">
            <TrackedAnchor
              href="tel:+905448322091"
              title="Arayın: +90 544 832 20 91"
              event="click_phone"
              eventSource="contact_section"
              className="liquid-glass flex flex-col gap-1 rounded-2xl bg-black/20 p-4 text-white"
            >
              <Phone className="mb-1 h-4 w-4 text-lime" aria-hidden="true" />
              <span className="text-xs text-white/60">Telefon</span>
              <span className="text-sm font-medium">+90 (544) 832 20 91</span>
            </TrackedAnchor>
            <TrackedAnchor
              href="mailto:psk.lokmanylmz@gmail.com"
              title="E-posta: psk.lokmanylmz@gmail.com"
              event="click_email"
              eventSource="contact_section"
              className="liquid-glass flex flex-col gap-1 rounded-2xl bg-black/20 p-4 text-white"
            >
              <Mail className="mb-1 h-4 w-4 text-lime" aria-hidden="true" />
              <span className="text-xs text-white/60">E-posta</span>
              <span className="text-[13px] font-medium [overflow-wrap:anywhere]">psk.lokmanylmz@gmail.com</span>
            </TrackedAnchor>
            <div className="liquid-glass flex flex-col gap-1 rounded-2xl bg-black/20 p-4 text-white">
              <MapPin className="mb-1 h-4 w-4 text-lime" aria-hidden="true" />
              <span className="text-xs text-white/60">Adres</span>
              <span className="text-sm font-medium">Cumhuriyet Mah. 93. Sk. No:21 D:12, Atakum</span>
            </div>
          </div>
        </Reveal>

        <div className="relative z-[4] mx-auto mt-12 w-[min(1100px,calc(100%-32px))] overflow-hidden rounded-[26px] pb-16 md:mt-16 md:pb-24">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.991582958689!2d36.26423416745912!3d41.33079638945286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x408879deef97da1f%3A0x30fa7f912eeeea6c!2sSamsun%20Atakum%20Psikolog%20-%20Lokman%20Y%C4%B1lmaz!5e0!3m2!1sen!2str!4v1773603194118!5m2!1sen!2str"
            title="Samsun Atakum Psikolog Lokman Yılmaz konumu"
            className="h-[360px] w-full rounded-[26px] grayscale-[30%]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
