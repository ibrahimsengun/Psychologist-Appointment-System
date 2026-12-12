import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/types/service';
import { Split } from './split';

const FEATURED_COUNT = 6;

export default function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null;
  const featured = services.slice(0, FEATURED_COUNT);
  const others = services.slice(FEATURED_COUNT);

  return (
    <section id="hizmetler" className="scroll-mt-24 bg-[#f6f8f1] py-24 md:py-32">
      <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <span className="pill reveal bg-white">Hizmetler</span>
          <Split className="h2 text-ink">
            Samsun psikolojik
            <br />
            <em>danışmanlık</em> hizmetleri
          </Split>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, i) => {
            const body = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-pill">
                  {service.cover_image && (
                    <Image
                      src={service.cover_image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex items-start justify-between gap-3 px-2 pb-2 pt-4">
                  <div>
                    <span className="text-[10.5px] font-medium text-[#2a3410]/70">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-1 text-[20px] font-normal tracking-[-0.03em] text-ink">{service.name}</h3>
                    {service.description && (
                      <p className="mt-2 line-clamp-2 text-sm leading-[1.4] text-[#2b2e27]">{service.description}</p>
                    )}
                  </div>
                  {service.slug && (
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pill text-olive transition-colors group-hover:bg-olive group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </>
            );
            return service.slug ? (
              <Link
                key={service.id}
                href={`/hizmetler/${service.slug}`}
                title={`${service.name} Hizmet Detayları`}
                className="card-reveal group rounded-[22px] bg-white p-2 shadow-[0_0_0_1px_rgba(0,0,0,.04)] transition-shadow hover:shadow-[0_20px_40px_rgba(30,45,5,.1)]"
              >
                {body}
              </Link>
            ) : (
              <div key={service.id} className="card-reveal group rounded-[22px] bg-white p-2">
                {body}
              </div>
            );
          })}
        </div>

        {others.length > 0 && (
          <div className="reveal mt-12 text-center">
            <p className="mb-4 text-xs font-medium text-[#2a3410]/70">Diğer hizmetler</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {others.map((service) => (
                <li key={service.id}>
                  {service.slug ? (
                    <Link
                      href={`/hizmetler/${service.slug}`}
                      title={`${service.name} Hizmet Detayları`}
                      className="pill bg-white text-[12px] shadow-[0_0_0_1px_rgba(0,0,0,.05)] hover:bg-lime"
                    >
                      {service.name}
                    </Link>
                  ) : (
                    <span className="pill bg-white text-[12px]">{service.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/hizmetler" title="Tüm Psikolojik Danışmanlık Hizmetlerini Gör" className="btn">
            Tüm hizmetler
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
