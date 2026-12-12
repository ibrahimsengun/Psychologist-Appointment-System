import Image from 'next/image';
import tree from '@/public/tasarim/tree.png';
import { GridSquares } from './grid-squares';
import { Split } from './split';

interface StatsProps {
  ratingAverage?: number;
  reviewCount?: number;
  serviceCount: number;
}

const APPROACHES = ['BDT', 'Psikodinamik', 'Çözüm Odaklı', 'Oyun Terapisi', 'Hipnoterapi'];

type Card = { label: string; to: number; dec: number; suf: string };

export default function Stats({ ratingAverage, reviewCount, serviceCount }: StatsProps) {
  const cards: Card[] = [];
  if (ratingAverage && reviewCount) {
    cards.push({ label: 'Google Puanı', to: Number(ratingAverage.toFixed(1)), dec: 1, suf: '/5' });
    cards.push({ label: 'Google Yorumu', to: reviewCount, dec: 0, suf: '' });
  }
  if (serviceCount > 0) cards.push({ label: 'Danışmanlık Alanı', to: serviceCount, dec: 0, suf: '' });
  cards.push({ label: 'Online Hizmet', to: 81, dec: 0, suf: ' il' });
  if (cards.length < 4) cards.push({ label: 'Uygulayıcı Eğitimi', to: 6, dec: 0, suf: '' });

  return (
    <section
      id="stats"
      className="relative overflow-hidden bg-white pb-[300px] pt-[90px] min-[901px]:h-screen min-[901px]:min-h-[680px] min-[901px]:p-0"
    >
      <GridSquares count={22} seed={5} />

      <div className="absolute bottom-0 left-1/2 z-[2] w-[min(340px,58vw)] -translate-x-1/2 min-[901px]:bottom-[-2%]">
        <Image id="tree" src={tree} alt="" sizes="340px" className="w-full" />
      </div>

      <div className="relative z-[3] flex h-full flex-col items-center justify-center gap-[22px] px-4 text-center">
        <span className="pill reveal">Danışanlar bize güveniyor</span>
        <Split className="h2 mb-[18px] text-ink">
          Yüz yüze Atakum&apos;da,
          <br />
          <em>online</em> her yerde.
        </Split>

        <div className="cards relative z-[4] grid w-[min(880px,100%)] grid-cols-2 gap-3 min-[901px]:grid-cols-4">
          {cards.slice(0, 4).map((c) => (
            <div
              key={c.label}
              className="card ticket flex h-[120px] flex-col justify-between rounded-[22px] bg-lime px-[22px] py-[18px] text-left min-[901px]:h-[150px]"
            >
              <span className="text-[10.5px] font-medium text-[#2a3410]">{c.label}</span>
              <b
                data-to={c.to}
                data-dec={c.dec}
                data-suf={c.suf}
                className="text-[clamp(30px,3.4vw,44px)] font-semibold leading-none tracking-[-0.04em] text-[#151a08] tabular-nums"
              >
                {c.to.toLocaleString('tr-TR', { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec })}
                {c.suf}
              </b>
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="relative z-[3] -mt-[18px] h-2.5 w-[min(820px,94%)] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.08),transparent)]"
        />

        <div className="relative flex w-[min(860px,100%)] justify-center">
          <div
            id="band"
            aria-hidden="true"
            className="absolute left-1/2 top-[-6px] z-[5] hidden h-16 w-[min(340px,58vw)] -translate-x-1/2 bg-white/[.12] backdrop-blur-[14px] [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)] min-[901px]:block"
          />
          <ul
            aria-label="Kullandığım yaklaşımlar"
            className="relative z-[6] flex w-[min(860px,100%)] flex-wrap justify-center gap-x-[26px] gap-y-[14px] px-2.5 py-1.5 text-[17px] font-bold tracking-[-0.03em] text-[#151515] min-[901px]:flex-nowrap min-[901px]:justify-between min-[901px]:gap-6 min-[901px]:text-[21px]"
          >
            {APPROACHES.map((a, i) => (
              <li key={a} className={`whitespace-nowrap ${i % 2 === 1 ? 'font-normal' : ''}`}>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
