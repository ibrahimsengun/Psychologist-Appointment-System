import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cleanBlogTitle } from '@/lib/blog-title';
import type { BlogPostListItem } from '@/types/blog';
import { extractYouTubeId, type Video } from '@/types/video';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Reveal } from './reveal';

function SectionHead({ tag, title, href, linkLabel, linkTitle }: { tag: string; title: React.ReactNode; href: string; linkLabel: string; linkTitle: string }) {
  return (
    <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end">
      <div className="flex flex-col items-start gap-4">
        <Reveal as="span" className="pill-tag">
          {tag}
        </Reveal>
        <Reveal
          as="h2"
          blur={8}
          delay={80}
          className="font-display text-[clamp(32px,4.4vw,60px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink"
        >
          {title}
        </Reveal>
      </div>
      <Link
        href={href}
        title={linkTitle}
        className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-olive hover:text-olive"
      >
        {linkLabel}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

export function BlogSection({ posts }: { posts: BlogPostListItem[] }) {
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="bg-white py-20 md:py-28">
      <div className="container px-6">
        <SectionHead
          tag="Makaleler & yazılar"
          title={
            <>
              Psikoloji <em className="italic text-olive">üzerine</em> yazılar
            </>
          }
          href="/blog"
          linkLabel="Tüm yazılar"
          linkTitle="Tüm Psikoloji Blog Yazılarını Gör"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post, i) => {
            const title = cleanBlogTitle(post.title);
            return (
              <Reveal key={post.id} delay={i * 120} y={40}>
                <Link href={`/blog/${post.slug}`} title={title} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-pill">
                    {post.cover_image && (
                      <Image
                        src={post.cover_image}
                        alt={title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <span className="frost absolute right-3 top-3 rounded-full p-2 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-xs text-ink/50">
                    <time dateTime={post.created_at}>
                      {new Date(post.created_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </time>
                    {post.categories?.[0] && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{post.categories[0].name}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-olive">
                    {title}
                  </h3>
                  {post.excerpt && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">{post.excerpt}</p>}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function VideosSection({ videos }: { videos: Video[] }) {
  const items = videos
    .map((video) => ({ video, id: extractYouTubeId(video.youtube_url) }))
    .filter((v): v is { video: Video; id: string } => !!v.id);
  if (items.length === 0) return null;

  return (
    <section className="overflow-hidden bg-white pb-20 md:pb-28">
      <div className="container px-6">
        <SectionHead
          tag="Videolar"
          title={
            <>
              Kısa, <em className="italic text-olive">bilgilendirici</em> videolar
            </>
          }
          href="/videolar"
          linkLabel="Tüm videolar"
          linkTitle="Tüm Videoları Gör"
        />

        <Carousel opts={{ align: 'start', loop: true }} className="w-full">
          <CarouselContent>
            {items.map(({ video, id }) => (
              <CarouselItem key={video.id} className="basis-[60%] sm:basis-1/3 lg:basis-1/4">
                <div className="overflow-hidden rounded-[22px] bg-ink">
                  <div className="relative aspect-[9/16]">
                    <iframe
                      src={`https://www.youtube.com/embed/${id}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                </div>
                <h3 className="mt-3 line-clamp-2 text-sm font-medium text-ink">{video.title}</h3>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 hidden bg-white md:flex" />
          <CarouselNext className="right-2 hidden bg-white md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
