import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Split } from './split';

const PORTRAIT =
  'https://amajmmkliepackibyxqe.supabase.co/storage/v1/object/public/blog-images/WhatsApp%20Image%202026-04-05%20at%2013.58.05.jpeg';

const EXPERTISE: { label: string; href?: string; title?: string }[] = [
  { label: 'Yetişkin Danışmanlığı' },
  { label: 'Ergen Danışmanlığı' },
  { label: 'Çocuk Danışmanlığı', href: '/samsun-cocuk-psikologu', title: 'Samsun Çocuk Psikoloğu' },
  { label: 'Aile ve Çift Danışmanlığı', href: '/atakum-aile-danismani', title: 'Atakum Aile Danışmanı' },
  { label: 'Bağlanma Odaklı Danışmanlık' },
  { label: 'Kaygı ve Stres Yönetimi' },
  { label: 'Travma ve Kriz Sonrası Destek' },
  { label: 'Duygu Düzenleme' },
  { label: 'Obsesif Düşünceler ve Kontrol' },
  { label: 'Öz Değer ve Kişisel Sınırlar' }
];

const TRAININGS = [
  'Bilişsel Davranışçı Terapi Uygulayıcı Eğitimi',
  'Çözüm Odaklı Terapi Uygulayıcı Eğitimi',
  'Psikodinamik Terapi Eğitimi',
  'Oyun Terapisi Uygulayıcı Eğitimi',
  'Hipnoterapi Eğitimi',
  'Klinik Görüşme ve Görüşme Teknikleri Eğitimi'
];

export default function About() {
  return (
    <section id="hakkimda" className="scroll-mt-24 bg-white py-24 md:py-32">
      <div className="mx-auto grid w-[min(1120px,calc(100%-32px))] grid-cols-1 items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="reveal relative mx-auto w-full max-w-[440px]">
          <div className="overflow-hidden rounded-[26px] shadow-[0_30px_60px_rgba(30,45,5,.18)]">
            <Image
              src={PORTRAIT}
              alt="Samsun Psikolog Uzman Psk. Lokman Yılmaz"
              width={550}
              height={700}
              sizes="(max-width: 768px) 90vw, 440px"
              className="h-auto w-full object-cover"
              quality={75}
            />
          </div>
          <span className="glass left-[-18px] top-[12%] w-[clamp(36px,5vw,64px)]" aria-hidden="true" />
          <span className="glass bottom-[14%] right-[-16px] w-[clamp(28px,3.4vw,44px)]" aria-hidden="true" />
        </div>

        <div className="flex flex-col items-start gap-5">
          <span className="pill reveal">Samsun Atakum Psikolog Hakkında</span>
          <Split className="h2 text-left text-ink">
            Uzm. Psk. Lokman Yılmaz:
            <br />
            <em>bilimle</em> ve <em>özenle</em> yanınızda.
          </Split>
          <div className="reveal space-y-4 text-[15px] leading-relaxed text-[#2b2e27]">
            <p>
              Ondokuz Mayıs Üniversitesi Psikoloji lisans eğitimimi onur derecesiyle, Evlilik ve Aile Danışmanlığı
              yüksek lisans eğitimimi yüksek onur derecesiyle tamamladım. Samsun Atakum&apos;da yüz yüze, Türkiye
              genelinde ve yurt dışında online psikolojik danışmanlık veriyorum.
            </p>
            <p>
              Psikodinamik yaklaşım, bilişsel davranışçı yaklaşım (BDT) ve çözüm odaklı yaklaşımdan faydalanıyorum.
              Her danışanın sürecini kendi ihtiyaç ve hedeflerine göre, kişiye özel bir planla yürütüyorum.
            </p>
          </div>

          <ul className="reveal flex flex-wrap gap-2">
            {EXPERTISE.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} title={item.title} className="pill gap-1 text-[12px] hover:bg-lime">
                    {item.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="pill bg-[#f4f6ef] text-[12px]">{item.label}</span>
                )}
              </li>
            ))}
          </ul>

          <details className="reveal group w-full border-t border-line pt-4">
            <summary className="cursor-pointer list-none text-sm font-medium text-ink">
              Aldığım eğitimler <span className="text-olive group-open:hidden">+</span>
              <span className="hidden text-olive group-open:inline">−</span>
            </summary>
            <ul className="mt-3 space-y-2 text-sm text-[#2b2e27]">
              {TRAININGS.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {t}
                </li>
              ))}
            </ul>
          </details>

          <Link href="/hakkimda" title="Hakkımda Detaylı Bilgi" className="btn reveal">
            Hakkımda daha fazlası
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
