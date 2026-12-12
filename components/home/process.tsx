'use client';

import Image from 'next/image';
import { useState } from 'react';
import cloudA from '@/public/tasarim/cloud-a.png';
import cloudB from '@/public/tasarim/cloud-b.png';
import { Split } from './split';

const STEPS = [
  {
    title: 'Randevunuzu alın',
    text: 'Online takvimden size uygun gün ve saati seçin. Atakum ofisinde yüz yüze ya da görüntülü görüşmeyle online başlayabilirsiniz.',
    color: 'text-olive',
    cloud: cloudB
  },
  {
    title: 'Tanışma görüşmesi',
    text: 'İlk görüşmede sizi neyin getirdiğini, beklentilerinizi ve hedeflerinizi birlikte konuşuruz. Konuşulanlar gizlilik ilkesiyle korunur.',
    color: 'text-leaf',
    cloud: cloudA
  },
  {
    title: 'Size özel süreç',
    text: 'İhtiyacınıza göre BDT, psikodinamik ya da çözüm odaklı yaklaşımlarla yapılandırılmış, kişiye özel bir danışmanlık planı yürütülür.',
    color: 'text-lime',
    cloud: cloudB
  }
];

/** Adımlar: masaüstünde üzerine gelince açılan 3 dikey panel, mobilde alt alta liste. */
export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="loop"
      className="relative overflow-hidden bg-white pb-10 pt-[12vh] min-[761px]:h-screen min-[761px]:min-h-[680px] min-[761px]:p-0"
    >
      <div
        data-par="-50"
        aria-hidden="true"
        className="loop-cloud pointer-events-none absolute left-[-14vw] top-[2vh] z-[3] w-[62vw] opacity-90 min-[761px]:left-[-4vw] min-[761px]:top-[4vh] min-[761px]:w-[min(36vw,520px)] min-[761px]:opacity-100"
      >
        <Image src={cloudA} alt="" sizes="520px" className="drift-a w-full" />
        <span className="glass" style={{ left: '6%', top: '30%', width: '15%' }} />
        <span className="glass" style={{ left: '23%', top: '58%', width: '13%' }} />
        <span className="glass" style={{ left: '38%', top: '24%', width: '13%' }} />
      </div>

      <div className="relative z-[4] flex flex-col items-center gap-4 px-4 text-center min-[761px]:absolute min-[761px]:inset-x-0 min-[761px]:top-[9vh]">
        <span className="pill reveal">Süreç nasıl işler?</span>
        <Split className="h2 text-ink">
          İlk adımı atmak
          <br />
          <em>düşündüğünüzden</em> kolay.
        </Split>
      </div>

      <ol
        id="track"
        className="relative z-[2] mt-10 flex flex-col min-[761px]:absolute min-[761px]:inset-0 min-[761px]:mt-0 min-[761px]:flex-row"
      >
        {STEPS.map((step, i) => {
          const isActive = active === i;
          return (
            <li
              key={step.title}
              tabIndex={0}
              aria-label={`Adım ${i + 1}: ${step.title}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`panel relative border-t border-line outline-none min-[761px]:h-full min-[761px]:flex-[0_0_clamp(96px,11vw,170px)] min-[761px]:overflow-hidden min-[761px]:border-r min-[761px]:border-t-0 min-[761px]:transition-[flex-grow] min-[761px]:duration-[900ms] min-[761px]:ease-[cubic-bezier(.77,0,.18,1)] min-[761px]:last:border-r-0 ${
                isActive ? 'min-[761px]:grow min-[761px]:cursor-default' : 'min-[761px]:cursor-pointer'
              }`}
            >
              <div className="panel-in flex items-end gap-[18px] px-4 py-7 min-[761px]:absolute min-[761px]:bottom-[10vh] min-[761px]:left-[clamp(14px,1.8vw,28px)] min-[761px]:w-max min-[761px]:gap-[clamp(16px,2vw,30px)] min-[761px]:p-0">
                <span
                  aria-hidden="true"
                  className={`text-[150px] font-semibold leading-[0.74] tracking-[-0.07em] min-[761px]:text-[clamp(170px,36vh,380px)] ${step.color}`}
                >
                  {i + 1}
                </span>
                <div
                  className={`relative pb-1 min-[761px]:w-[min(400px,30vw)] ${
                    isActive
                      ? 'min-[761px]:opacity-100 min-[761px]:[filter:none] min-[761px]:[transform:none] min-[761px]:[transition:opacity_.7s_.4s,transform_.9s_.35s_cubic-bezier(.2,.8,.2,1),filter_.7s_.4s]'
                      : 'min-[761px]:opacity-0 min-[761px]:[filter:blur(6px)] min-[761px]:[transform:translateX(-24px)] min-[761px]:[transition:opacity_.4s,transform_.5s,filter_.4s]'
                  }`}
                >
                  <Image
                    src={step.cloud}
                    alt=""
                    sizes="250px"
                    className="mini-cloud absolute bottom-[calc(100%+clamp(70px,13vh,150px))] left-[-10%] hidden w-[min(18vw,250px)] max-w-none min-[761px]:block"
                  />
                  <h3 className="mb-3 text-[clamp(20px,1.7vw,26px)] font-normal tracking-[-0.03em] text-ink">{step.title}</h3>
                  <p className="text-sm leading-[1.4] text-[#2b2e27]">{step.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
