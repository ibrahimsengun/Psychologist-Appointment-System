// ============================================================
// Shared Schema.org structured data constants and builders
// ============================================================

// ---- Sabit Değerler ----

export const SITE_URL = 'https://www.lokmanyilmaz.com.tr';

export const PERSON_NAME = 'Lokman Yılmaz';
export const PERSON_TITLE = 'Uzman Psikolog ve Aile Danışmanı';
export const PERSON_PHONE = '+905448322091';
export const PERSON_EMAIL = 'psk.lokmanylmz@gmail.com';
export const PERSON_IMAGE =
    'https://amajmmkliepackibyxqe.supabase.co/storage/v1/object/public/blog-images/WhatsApp%20Image%202025-12-19%20at%2017.02.36.jpeg';

// Lokman Yılmaz'ın site dışındaki resmi profilleri; arama motorları ve yapay zekâ
// sistemleri kişiyi bu profillerle eşleştirir. Yeni profil açılınca buraya eklenir.
export const SAME_AS = [
    'https://www.instagram.com/psikologlokmanyilmaz/',
    'https://www.doktorsitesi.com/uzm-psk-lokman-yilmaz/psikoloji/samsun',
];

// Sayfa kendi openGraph'ını tanımlayınca layout'taki görsel kaybolur; her sayfa bunu eklemeli
export const OG_IMAGE = {
    url: `${SITE_URL}/og-image.png`,
    width: 1200,
    height: 630,
    alt: `Uzman Psikolog ${PERSON_NAME} - Samsun Aile Danışmanı`,
};

export const ADDRESS_SAMSUN = {
    '@type': 'PostalAddress' as const,
    streetAddress: 'Cumhuriyet Mahallesi 93. Sokak No:21 Daire 12',
    addressLocality: 'Atakum',
    addressRegion: 'Samsun',
    postalCode: '55200',
    addressCountry: 'TR',
};

// Tek adres var; eski içe aktarmalar bozulmasın diye aynı nesne
export const ADDRESS_ATAKUM = ADDRESS_SAMSUN;

// Google İşletme Profili ve site metniyle aynı olmalı
export const OPENING_HOURS = [
    {
        '@type': 'OpeningHoursSpecification' as const,
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '21:00',
    },
];

// Sitedeki tek işletme kaydı; Google İşletme Profili'ndeki adla birebir aynı
export const BUSINESS_NAME = `Uzman Psk. ${PERSON_NAME}`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
const BUSINESS_GEO = {
    '@type': 'GeoCoordinates' as const,
    latitude: '41.3287',
    longitude: '36.2921',
};

export const AREA_SERVED = [
    {
        '@type': 'City' as const,
        name: 'Samsun',
        '@id': 'https://www.wikidata.org/wiki/Q79876',
    },
    ...(
        ['Atakum', 'İlkadım', 'Canik', 'Bafra'] as const
    ).map((name) => ({
        '@type': 'AdministrativeArea' as const,
        name,
        containedIn: { '@type': 'City' as const, name: 'Samsun' },
    })),
];

// ---- Schema Builder Fonksiyonları ----

/** Kişi (Person) schema'sı */
export function buildPersonSchema(overrides?: {
    description?: string;
    url?: string;
    address?: object;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: PERSON_NAME,
        jobTitle: PERSON_TITLE,
        description: overrides?.description ?? `Samsun Atakum'da psikolog ve aile danışmanlığı hizmeti veren uzman psikolog`,
        image: PERSON_IMAGE,
        url: overrides?.url ?? `${SITE_URL}/hakkimda`,
        address: overrides?.address ?? ADDRESS_SAMSUN,
        telephone: PERSON_PHONE,
        email: PERSON_EMAIL,
        sameAs: SAME_AS,
        worksFor: {
            '@type': 'ProfessionalService',
            '@id': BUSINESS_ID,
            name: BUSINESS_NAME,
        },
    };
}

/** İşletme (ProfessionalService) schema'sı – tüm sayfalarda aynı tek kayıt */
export function buildBusinessSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        '@id': BUSINESS_ID,
        name: BUSINESS_NAME,
        description: "Samsun Atakum'da yüz yüze, Türkiye genelinde online psikolojik danışmanlık ve aile danışmanlığı",
        image: PERSON_IMAGE,
        logo: PERSON_IMAGE,
        url: SITE_URL,
        address: ADDRESS_SAMSUN,
        geo: BUSINESS_GEO,
        areaServed: AREA_SERVED,
        telephone: PERSON_PHONE,
        email: PERSON_EMAIL,
        priceRange: '$$',
        openingHoursSpecification: OPENING_HOURS,
        sameAs: SAME_AS,
    };
}

/** Breadcrumb schema'sı */
export function buildBreadcrumbSchema(
    items: Array<{ name: string; path?: string }>
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Ana Sayfa',
                item: SITE_URL,
            },
            ...items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 2,
                name: item.name,
                item: item.path ? `${SITE_URL}${item.path}` : undefined,
            })),
        ],
    };
}

/** FAQ schema'sı */
export function buildFAQSchema(
    faqs: Array<{ question: string; answer: string }>
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };
}

/** Blog Yazısı (BlogPosting) schema'sı */
export function buildBlogPostSchema(post: {
    title: string;
    description: string;
    slug: string;
    coverImage?: string | null;
    createdAt: string;
    updatedAt?: string | null;
    wordCount: number;
    keywords?: string;
    section?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        image: post.coverImage ? [post.coverImage] : [],
        datePublished: post.createdAt,
        dateModified: post.updatedAt ?? post.createdAt,
        wordCount: post.wordCount,
        author: {
            '@type': 'Person',
            name: PERSON_NAME,
            url: `${SITE_URL}/hakkimda`,
        },
        publisher: {
            '@type': 'Person',
            name: PERSON_NAME,
            url: `${SITE_URL}/hakkimda`,
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/blog/${post.slug}`,
        },
        keywords: post.keywords,
        articleSection: post.section ?? 'Genel',
    };
}

/** Hizmet (Service) schema'sı */
export function buildServiceSchema(service: {
    name: string;
    description: string;
    slug: string;
    coverImage?: string | null;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        description: service.description,
        image: service.coverImage ? [service.coverImage] : [],
        provider: {
            '@type': 'Person',
            name: PERSON_NAME,
            url: `${SITE_URL}/hakkimda`,
        },
        areaServed: {
            '@type': 'City',
            name: 'Samsun',
        },
        url: `${SITE_URL}/hizmetler/${service.slug}`,
    };
}

/** JSON-LD script tag'ı oluşturan yardımcı */
export function JsonLd({ data }: { data: object }): JSX.Element {
    return (
        <script
            type="application/ld+json"
            // "<" kaçırılır; metin içindeki "</script>" etiketi kapatamaz
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}

