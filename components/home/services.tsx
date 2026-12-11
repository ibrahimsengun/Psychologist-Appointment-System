import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/types/service';
import { Reveal } from './reveal';

const FEATURED_COUNT = 6;

export default function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null;
  const featured = services.slice(0, FEATURED_COUNT);
  const others = services.slice(FEATURED_COUNT);

  return (
    <section id="hizmetler" className="relative scroll-mt-24 overflow-hidden bg-black px-6 pb-28 pt-8 text-white md:pb-40">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_60%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal y={30} className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <h2 className="text-3xl tracking-tight md:text-5xl">
            Samsun psikolojik <em className="serif-em text-white/60">danışmanlık</em> hizmetleri
          </h2>
          <Link
            href="/hizmetler"
            title="Tüm Psikolojik Danışmanlık Hizmetlerini Gör"
            className="hidden shrink-0 text-sm text-white/40 transition-colors hover:text-white md:block"
          >
            Tüm hizmetler →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {featured.map((service, i) => {
            const body = (
              <>
                <div className="relative aspect-video overflow-hidden">
                  {service.cover_image ? (
                    <Image
                      src={service.cover_image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#4d6a10_0%,#121410_70%)] transition-transform duration-700 group-hover:scale-105" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-white/40">
                      {String(i + 1).padStart(2, '0')} · Hizmet
                    </span>
                    {service.slug && (
                      <span className="liquid-glass rounded-full p-2 text-white transition-colors group-hover:text-lime">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <h3 className="mb-3 text-xl tracking-tight text-white md:text-2xl">{service.name}</h3>
                  {service.description && (
                    <p className="line-clamp-3 text-sm leading-relaxed text-white/50">{service.description}</p>
                  )}
                </div>
              </>
            );

            return (
              <Reveal key={service.id} y={50} delay={(i % 3) * 150}>
                {service.slug ? (
                  <Link
                    href={`/hizmetler/${service.slug}`}
                    title={`${service.name} Hizmet Detayları`}
                    className="liquid-glass group block h-full rounded-3xl"
                  >
                    {body}
                  </Link>
                ) : (
                  <div className="liquid-glass group h-full rounded-3xl">{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        {others.length > 0 && (
          <Reveal className="mt-14">
            <p className="mb-5 text-xs uppercase tracking-widest text-white/40">Diğer hizmetler</p>
            <ul className="flex flex-wrap gap-2.5">
              {others.map((service) => (
                <li key={service.id}>
                  {service.slug ? (
                    <Link
                      href={`/hizmetler/${service.slug}`}
                      title={`${service.name} Hizmet Detayları`}
                      className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {service.name}
                      <ArrowUpRight className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="liquid-glass inline-flex rounded-full px-4 py-2 text-sm text-white/70">{service.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <div className="mt-12 text-center md:hidden">
          <Link
            href="/hizmetler"
            title="Tüm Psikolojik Danışmanlık Hizmetlerini Gör"
            className="liquid-glass inline-flex rounded-full px-8 py-3 text-sm font-medium text-white"
          >
            Tüm hizmetler
          </Link>
        </div>
      </div>
    </section>
  );
}
