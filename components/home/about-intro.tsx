import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './reveal';

const OFFICE_IMAGE =
  'https://amajmmkliepackibyxqe.supabase.co/storage/v1/object/public/blog-images/WhatsApp%20Image%202025-12-19%20at%2017.33.35%20(1)%20(2).jpeg';
const STUDIO_IMAGE =
  'https://amajmmkliepackibyxqe.supabase.co/storage/v1/object/public/blog-images/unwatermarked_Gemini_Generated_Image_jbmorwjbmorwjbmo.png';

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

/** Ana sayfanın koyu "Hakkımda" bölümü: başlık, öne çıkan görsel ve Bilim × Empati. */
export default function AboutIntro() {
  return (
    <section id="hakkimda" className="relative scroll-mt-24 overflow-hidden bg-black text-white">
      {/* Başlık */}
      <div className="relative px-6 pb-10 pt-28 md:pb-14 md:pt-40">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.05)_0%,_transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl">
          <Reveal as="p" y={20} className="mb-6 text-sm uppercase tracking-widest text-white/40">
            Samsun Atakum Psikolog Hakkında
          </Reveal>
          <Reveal
            as="h2"
            y={40}
            delay={100}
            className="text-4xl leading-[1.1] tracking-tight md:text-6xl lg:text-7xl"
          >
            Uzm. Psk. Lokman Yılmaz <em className="serif-em text-white/60">ile</em>
            <br className="hidden md:block" /> <em className="serif-em text-white/60">her hikâyeye özenle,</em>{' '}
            <em className="serif-em text-lime">bilimle</em> <em className="serif-em text-white/60">yaklaşan</em> bir danışmanlık.
          </Reveal>
        </div>
      </div>

      {/* Öne çıkan görsel ve yaklaşım kartı */}
      <div className="px-6 pb-20 pt-4 md:pb-32 md:pt-8">
        <Reveal y={60} className="relative mx-auto aspect-[4/5] max-w-6xl overflow-hidden rounded-3xl sm:aspect-[16/10] md:aspect-video">
          <Image
            src={OFFICE_IMAGE}
            alt="Samsun Atakum Aile Danışmanı Lokman Yılmaz"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
            quality={75}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-5 md:flex-row md:items-end md:justify-between md:p-10">
            <div className="liquid-glass max-w-md rounded-2xl p-6 md:p-8">
              <p className="mb-3 text-xs uppercase tracking-widest text-white/50">Danışmanlık Yaklaşımı</p>
              <p className="text-sm leading-relaxed text-white md:text-base">
                Her bireyin yaşam hikâyesinin benzersiz olduğunu kabul eden bütüncül bir yaklaşımla; bilimsel
                temelli yöntemlerle güvenli, empatik ve gizliliğe dayalı bir çalışma ortamı oluşturuyorum.
              </p>
            </div>
            <Link
              href="/hakkimda"
              title="Hakkımda Detaylı Bilgi"
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95"
            >
              Hakkımda daha fazlası
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Bilim × Empati */}
      <div className="px-6 py-20 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal as="h3" y={40} className="mb-14 text-5xl tracking-tight md:mb-20 md:text-7xl lg:text-8xl">
            Bilim <em className="serif-em text-white/40">×</em> Empati
          </Reveal>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            <Reveal y={0} className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-auto md:min-h-[520px]">
              <Image
                src={STUDIO_IMAGE}
                alt="Samsun Psikolog Lokman Yılmaz"
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover object-[center_40%]"
                quality={75}
              />
            </Reveal>

            <Reveal delay={120} className="flex flex-col justify-center gap-8">
              <div>
                <p className="mb-4 text-xs uppercase tracking-widest text-white/40">Eğitim ve deneyim</p>
                <p className="text-base leading-relaxed text-white/70 md:text-lg">
                  Merhabalar, ben <strong className="font-semibold text-white">Uzm. Psk. Lokman Yılmaz</strong>.
                  Ondokuz Mayıs Üniversitesi Psikoloji lisans eğitimimi onur derecesiyle, Evlilik ve Aile
                  Danışmanlığı yüksek lisans eğitimimi yüksek onur derecesiyle tamamladım. Şu anda Samsun
                  Atakum&apos;da yüz yüze, Türkiye genelinde ve yurt dışında online psikolojik danışmanlık
                  veriyorum.
                </p>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div>
                <p className="mb-4 text-xs uppercase tracking-widest text-white/40">Çalışma biçimi</p>
                <p className="text-base leading-relaxed text-white/70 md:text-lg">
                  Psikodinamik yaklaşım, bilişsel davranışçı yaklaşım (BDT) ve çözüm odaklı yaklaşımdan
                  faydalanıyorum. Her danışanın sürecini kendi ihtiyaç ve hedeflerine göre yapılandırılmış, kişiye
                  özel bir planla yürütüyorum.
                </p>
              </div>
              <blockquote className="font-display text-2xl italic leading-snug text-white/90 md:text-3xl">
                &ldquo;Kendine faydası olmayanın başkasına nasıl faydası olabilir ki?&rdquo;
              </blockquote>
            </Reveal>
          </div>

          {/* Uzmanlık alanları ve eğitimler */}
          <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <p className="mb-5 text-xs uppercase tracking-widest text-white/40">Uzmanlık alanları</p>
              <ul className="flex flex-wrap gap-2.5">
                {EXPERTISE.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        title={item.title}
                        className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
                      >
                        {item.label}
                        <ArrowUpRight className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className="liquid-glass inline-flex rounded-full px-4 py-2 text-sm text-white/80">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <p className="mb-5 text-xs uppercase tracking-widest text-white/40">Aldığım eğitimler</p>
              <ul className="space-y-3">
                {TRAININGS.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-white/70">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
