import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { FAQ } from '@/types/faq';
import { Reveal } from './reveal';

export default function Faq({ faqs }: { faqs: FAQ[] }) {
  if (faqs.length === 0) return null;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  };

  return (
    <section id="sss" className="scroll-mt-24 bg-white py-20 md:py-28">
      <script
        type="application/ld+json"
        // JSON.stringify çıktısı; kullanıcı HTML'i basılmıyor
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="container grid grid-cols-1 gap-10 px-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div className="flex flex-col items-start gap-4 md:sticky md:top-28 md:self-start">
          <Reveal as="span" className="pill-tag">
            Sıkça sorulanlar
          </Reveal>
          <Reveal
            as="h2"
            blur={8}
            delay={80}
            className="font-display text-[clamp(32px,4.4vw,60px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink"
          >
            Aklınıza <em className="italic text-olive">takılanlar</em>
          </Reveal>
          <p className="max-w-sm text-ink/60">
            Psikolojik danışmanlık süreciyle ilgili merak ettiğiniz soruların cevapları.
          </p>
          <Link href="/sss" className="text-sm font-medium text-olive underline-offset-4 hover:underline">
            Tüm soruları görüntüle →
          </Link>
        </div>

        <Accordion type="single" collapsible defaultValue={faqs[0]?.id} className="w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id} className="border-b border-[#eef0ea]">
              <AccordionTrigger className="py-6 text-left text-lg font-medium tracking-[-0.02em] text-ink hover:no-underline md:text-xl">
                <span className="pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-ink/65">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
