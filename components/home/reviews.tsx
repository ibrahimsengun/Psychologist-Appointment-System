import Image from 'next/image';
import Link from 'next/link';
import cloudB from '@/public/tasarim/cloud-b.png';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { StarRating } from '@/components/star-rating';
import { formatRating, summarizeReviews } from '@/lib/reviews';
import type { Review } from '@/types/review';
import { Split } from './split';

function Initials({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-sm font-semibold text-ink">
      {initials}
    </span>
  );
}

export default function Reviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;
  const summary = summarizeReviews(reviews)!;

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image src={cloudB} alt="" sizes="520px" className="drift-b absolute right-[-8%] top-[-4%] w-[min(40vw,520px)] opacity-80" />
      </div>

      <div className="container relative z-10 px-6">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="pill reveal bg-white">Danışan yorumları</span>
          <Split className="h2 text-ink">
            Güvene dayalı bir ilişkinin <em>yansımaları</em>
          </Split>
          <div className="reveal mt-2 flex flex-col items-center gap-x-6 gap-y-3 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-semibold tracking-tight text-ink">{formatRating(summary.average)}</span>
              <div className="text-left">
                <StarRating rating={summary.average} className="h-4 w-4" />
                <p className="mt-1 text-xs text-ink/50">{summary.count} Google yorumu</p>
              </div>
            </div>
            <Link href="/yorumlar" className="text-sm font-medium text-olive underline-offset-4 hover:underline">
              Tüm yorumları oku <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <Carousel opts={{ align: 'start', loop: true }} className="mx-auto w-full max-w-6xl">
          <CarouselContent>
            {reviews.slice(0, 8).map((review) => (
              <CarouselItem key={review.id} className="basis-[85%] sm:basis-1/2 lg:basis-1/3">
                <figure className="frost flex h-full flex-col rounded-[22px] p-6">
                  <StarRating rating={review.rating} className="h-4 w-4" />
                  <blockquote className="mt-4 line-clamp-6 flex-1 text-[15px] leading-relaxed text-ink/80">
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    {review.profile_photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.profile_photo_url}
                        alt=""
                        className="h-11 w-11 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <Initials name={review.author_name} />
                    )}
                    <span>
                      <span className="block text-sm font-semibold text-ink">{review.author_name}</span>
                      {review.relative_time && <span className="block text-xs text-ink/50">{review.relative_time}</span>}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-12 hidden border-ink/10 bg-white md:flex" />
          <CarouselNext className="-right-12 hidden border-ink/10 bg-white md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
