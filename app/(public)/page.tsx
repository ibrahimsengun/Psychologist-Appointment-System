import { getPublishedBlogPosts } from '@/actions/blog-actions';
import { getHomepageFAQs } from '@/actions/faq-actions';
import { getReviews } from '@/actions/review-actions';
import { getPublishedServices } from '@/actions/service-actions';
import { getVideos } from '@/actions/video-actions';
import About from '@/components/home/about';
import CtaContact from '@/components/home/cta-contact';
import Faq from '@/components/home/faq';
import Hero from '@/components/home/hero';
import HomeMotion from '@/components/home/home-motion';
import { BlogSection, VideosSection } from '@/components/home/journal';
import Process from '@/components/home/process';
import Reviews from '@/components/home/reviews';
import Services from '@/components/home/services';
import Stats from '@/components/home/stats';
import { summarizeReviews } from '@/lib/reviews';
import { buildBusinessSchema, buildPersonSchema, JsonLd, SITE_URL } from '@/lib/schema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL
  }
};

// Açılış animasyonu için: ilk boyamadan önce sayfayı küçültülmüş başlatır (sabit metin, kullanıcı verisi yok).
const INTRO_SCRIPT =
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('home-intro')";

export default async function Home() {
  const [blogPosts, services, faqs, videos, reviews] = await Promise.all([
    getPublishedBlogPosts(),
    getPublishedServices(),
    getHomepageFAQs(),
    getVideos(),
    getReviews()
  ]);

  const businessJsonLd = buildBusinessSchema();
  const personJsonLd = buildPersonSchema();
  const reviewSummary = summarizeReviews(reviews);

  return (
    <>
      {/* Bölümlerden önce gelmeli: sayfadan çıkarken temizliği onlar silinmeden yapar */}
      <HomeMotion />
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <JsonLd data={businessJsonLd} />
      <JsonLd data={personJsonLd} />
      <Hero />
      <Stats
        ratingAverage={reviewSummary?.average}
        reviewCount={reviewSummary?.count}
        serviceCount={services.length}
      />
      <Process />
      <About />
      <Services services={services} />
      <Reviews reviews={reviews} />
      <BlogSection posts={blogPosts.slice(0, 3)} />
      <VideosSection videos={videos.slice(0, 8)} />
      <Faq faqs={faqs} />
      <CtaContact />
    </>
  );
}
