import { demoteContentHeadings } from '@/lib/demote-content-headings';
import { getServiceBySlug, getPublishedServices } from '@/actions/service-actions';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata, ResolvingMetadata } from 'next';
import { buildServiceSchema, JsonLd, SITE_URL, PERSON_NAME, OG_IMAGE } from '@/lib/schema';
import { CallToAction } from '@/components/call-to-action';

type Props = {
    params: Promise<{ slug: string }>;
};

export const revalidate = 86400;

// Yayınlanmış hizmetler build sırasında hazırlanır; yenileri ilk ziyarette önbelleğe alınır
export async function generateStaticParams() {
    const services = await getPublishedServices();
    return services.map((service) => ({ slug: service.slug }));
}

function calculateReadingTime(content: string): number {
    const plainText = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = plainText.split(/\s+/).length;
    const wordsPerMinute = 200;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const slug = (await params).slug;

    // Olmayan hizmette hata fırlatılırsa sayfa 404 yerine 500 döner
    let service;
    try {
        service = await getServiceBySlug(slug);
    } catch {
        notFound();
    }

    const description = service.meta_description || service.excerpt || service.description || '';

    return {
        title: `${service.name} | Uzman Psk. ${PERSON_NAME}`,
        description: description,
        openGraph: {
            title: `${service.name} | Uzman Psk. ${PERSON_NAME}`,
            description: description,
            type: 'website',
            images: service.cover_image ? [{ url: service.cover_image }] : [OG_IMAGE]
        },
        twitter: {
            card: 'summary_large_image',
            title: `${service.name} | Uzman Psk. ${PERSON_NAME}`,
            description: description,
            images: service.cover_image ? [service.cover_image] : [OG_IMAGE.url]
        },
        alternates: {
            canonical: `${SITE_URL}/hizmetler/${slug}`
        }
    };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    let service;
    try {
        service = await getServiceBySlug(slug);
    } catch {
        notFound();
    }

    if (!service) {
        notFound();
    }

    const [allServices] = await Promise.all([
        getPublishedServices()
    ]);

    const readingTime = calculateReadingTime(service.content);
    const description = service.meta_description || service.excerpt || service.description || '';

    const jsonLd = buildServiceSchema({
        name: service.name,
        description: description,
        slug: slug,
        coverImage: service.cover_image,
    });

    return (
        <div className="container py-8 max-w-7xl">
            <Breadcrumb
                items={[{ label: 'Hizmetler', href: '/hizmetler' }, { label: service.name }]}
            />
            <JsonLd data={jsonLd} />

            <div className="flex gap-8">
                {/* Sticky Sidebar - Tüm Hizmetler */}
                <aside className="hidden lg:block w-64 shrink-0">
                    <div className="sticky top-24">
                        <nav className="rounded-2xl border border-border/50 bg-background/80 backdrop-blur-sm p-5 shadow-sm">
                            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                                Tüm Hizmetler
                            </h2>
                            <ul className="space-y-1">
                                {allServices.map((s) => {
                                    const isActive = s.slug === slug;
                                    return (
                                        <li key={s.id}>
                                            <Link
                                                href={`/hizmetler/${s.slug}`}
                                                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium
                                                    transition-all duration-200 group/item
                                                    ${isActive
                                                        ? 'text-primary bg-primary/10'
                                                        : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                                                    }`}
                                            >
                                                <span className={`w-1.5 h-1.5 rounded-full transition-all duration-200
                                                    ${isActive
                                                        ? 'bg-primary scale-125'
                                                        : 'bg-primary/40 group-hover/item:bg-primary group-hover/item:scale-125'
                                                    }`} />
                                                {s.name}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </div>
                </aside>

                {/* Ana İçerik */}
                <article className="flex-1 min-w-0 max-w-4xl">
                    {service.status !== 'published' && (
                        <div className="mb-6 flex items-center gap-3 rounded-xl border-2 border-yellow-500/30 bg-yellow-50 dark:bg-yellow-950/30 px-5 py-3">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500 text-white text-xs font-bold">!</span>
                            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                Bu hizmet henüz <strong>taslak</strong> aşamasındadır ve ziyaretçiler tarafından görüntülenemez.
                            </p>
                        </div>
                    )}

                    <h1 className="text-4xl font-bold mb-4">{service.name}</h1>

                    {service.cover_image && (
                        <div className="relative aspect-video mb-8">
                            <Image
                                src={service.cover_image}
                                alt={service.name}
                                fill
                                className="object-cover rounded-lg"
                                priority
                            />
                        </div>
                    )}

                    {service.content && (
                        <div
                            className="prose prose-lg dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: demoteContentHeadings(service.content) }}
                        />
                    )}

                    {/* CTA Banner Section */}
                    <div className="mt-12">
                        <CallToAction
                            title={`${service.name} Süreci İçin Profesyonel Destek`}
                            description="Bu konu hakkında daha fazla bilgi almak veya hemen randevu oluşturmak için bizimle iletişime geçebilirsiniz."
                        />
                    </div>
                </article>
            </div>
        </div>
    );
}
