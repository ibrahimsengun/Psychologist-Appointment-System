'use client';

import { useState } from 'react';
import { Reveal } from './reveal';

const STEPS = [
  {
    title: 'Randevunuzu alın',
    text: 'Online takvimden size uygun gün ve saati seçin. Yüz yüze Atakum ofisinde ya da görüntülü görüşmeyle online olarak başlayabilirsiniz.',
    color: 'text-olive'
  },
  {
    title: 'Tanışma görüşmesi',
    text: 'İlk görüşmede sizi neyin getirdiğini, beklentilerinizi ve hedeflerinizi birlikte konuşuruz. Her şey gizlilik ilkesiyle korunur.',
    color: 'text-leaf'
  },
  {
    title: 'Size özel süreç',
    text: 'İhtiyacınıza göre BDT, psikodinamik ya da çözüm odaklı yaklaşımlarla yapılandırılmış, kişiye özel bir danışmanlık planı yürütülür.',
    color: 'text-lime'
  }
];

/** "Süreç nasıl işler?" — masaüstünde üzerine gelince açılan 3 panel, mobilde alt alta liste. */
export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-white pb-10 pt-24 md:h-screen md:min-h-[680px] md:p-0">
      {/* Dekoratif bulut */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[4vw] top-[4vh] z-[3] w-[min(36vw,520px)]">
        <div className="soft-cloud drift-a relative h-[200px] w-full bg-pill" />
        <span className="glass-square" style={{ left: '12%', top: '40%', width: '15%' }} />
        <span className="glass-square" style={{ left: '30%', top: '70%', width: '12%', animationDelay: '1.4s' }} />
        <span className="glass-square" style={{ left: '46%', top: '30%', width: '12%', animationDelay: '2.6s' }} />
      </div>

      <div className="relative z-[4] flex flex-col items-center gap-4 px-4 text-center md:absolute md:inset-x-0 md:top-[9vh]">
        <Reveal as="span" className="pill-tag">
          Süreç nasıl işler?
        </Reveal>
        <Reveal
          as="h2"
          blur={8}
          delay={80}
          className="font-display text-[clamp(32px,4.4vw,60px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink"
        >
          İlk adımı atmak, <em className="italic text-olive">düşündüğünüzden</em>
          <br />
          daha kolay.
        </Reveal>
      </div>

      <ol className="relative z-[2] mt-10 flex flex-col md:absolute md:inset-0 md:mt-0 md:flex-row">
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
              className={`relative border-t border-[#eef0ea] outline-none transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(.77,0,.18,1)] md:h-full md:flex-[0_0_clamp(96px,11vw,170px)] md:overflow-hidden md:border-r md:border-t-0 md:last:border-r-0 focus-visible:bg-pill/30 ${
                isActive ? 'md:grow md:cursor-default' : 'md:cursor-pointer'
              }`}
            >
              <div className="flex items-end gap-5 px-4 py-7 md:absolute md:bottom-[10vh] md:left-[clamp(14px,1.8vw,28px)] md:w-max md:gap-[clamp(16px,2vw,30px)] md:p-0">
                <span
                  aria-hidden="true"
                  className={`text-[130px] font-semibold leading-[0.74] tracking-[-0.07em] md:text-[clamp(170px,36vh,380px)] ${step.color}`}
                >
                  {i + 1}
                </span>
                <div
                  className={`relative pb-1 md:w-[min(400px,30vw)] ${
                    isActive
                      ? 'md:translate-x-0 md:opacity-100 md:blur-0 md:transition-[opacity,transform,filter] md:delay-[400ms] md:duration-700'
                      : 'md:-translate-x-6 md:opacity-0 md:blur-[6px] md:transition-[opacity,transform,filter] md:duration-500'
                  }`}
                >
                  <h3 className="mb-3 text-[clamp(20px,1.7vw,26px)] font-normal tracking-[-0.03em] text-ink">{step.title}</h3>
                  <p className="text-sm leading-[1.45] text-[#2b2e27]">{step.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
