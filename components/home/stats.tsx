import { CountUp } from './count-up';
import { GridSquares } from './grid-squares';
import { Reveal } from './reveal';

interface StatsProps {
  ratingAverage?: number;
  reviewCount?: number;
  serviceCount: number;
}

const APPROACHES = [
  'Bilişsel Davranışçı Terapi',
  'Psikodinamik',
  'Çözüm Odaklı',
  'Oyun Terapisi',
  'Hipnoterapi'
];

type Card = { label: string; to?: number; decimals?: number; suffix?: string; text?: string };

export default function Stats({ ratingAverage, reviewCount, serviceCount }: StatsProps) {
  const cards: Card[] = [];
  if (ratingAverage && reviewCount) {
    cards.push({ label: 'Google Puanı', to: ratingAverage, decimals: 1, suffix: '/5' });
    cards.push({ label: 'Google Yorumu', to: reviewCount });
  }
  if (serviceCount > 0) cards.push({ label: 'Danışmanlık Alanı', to: serviceCount });
  cards.push({ label: 'Her Gün Açık', text: '10–21' });
  if (cards.length < 4) cards.push({ label: 'Online Görüşme', text: '81 il' });

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <GridSquares count={16} seed={7} />

      <div className="container relative z-10 flex flex-col items-center gap-5 px-4 text-center">
        <Reveal as="span" className="pill-tag">
          Güvenle yanınızda
        </Reveal>
        <Reveal
          as="h2"
          blur={8}
          delay={80}
          className="mb-4 font-display text-[clamp(32px,4.4vw,60px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink"
        >
          Yüz yüze Atakum&apos;da,
          <br />
          <em className="italic text-olive">online</em> Türkiye&apos;nin her yerinde.
        </Reveal>

        <div className="grid w-full max-w-[880px] grid-cols-2 gap-3 md:grid-cols-4">
          {cards.slice(0, 4).map((card, i) => (
            <Reveal
              key={card.label}
              delay={i * 80}
              y={40}
              className="ticket flex h-[124px] flex-col justify-between rounded-[22px] bg-lime px-5 py-4 text-left md:h-[150px] md:px-6"
            >
              <span className="text-[11px] font-medium text-[#2a3410]">{card.label}</span>
              <b className="text-[clamp(30px,3.4vw,44px)] font-semibold leading-none tracking-[-0.04em] text-[#151a08]">
                {card.text ?? <CountUp to={card.to!} decimals={card.decimals} suffix={card.suffix} />}
              </b>
            </Reveal>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="-mt-3 h-2.5 w-[min(820px,94%)] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.08),transparent)]"
        />

        <Reveal className="mt-6 w-full max-w-[920px]">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-ink/40">Kullandığım yaklaşımlar</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[17px] font-semibold tracking-[-0.02em] text-ink/80 md:text-xl">
            {APPROACHES.map((name, i) => (
              <li key={name} className="flex items-center gap-8">
                {i > 0 && <span aria-hidden="true" className="hidden h-1.5 w-1.5 rounded-full bg-lime md:inline-block" />}
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
