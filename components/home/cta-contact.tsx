import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { TrackedAnchor } from '@/components/tracked-anchor';
import { TrackedLink } from '@/components/tracked-link';
import night from '@/public/tasarim/night.png';
import { GridSquares } from './grid-squares';
import { Petals } from './petals';
import { Split } from './split';

export default function CtaContact() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-white pt-[60px] min-[761px]:h-[110vh] min-[761px]:min-h-[720px] min-[761px]:p-0"
    >
      <span id="iletisim" className="absolute top-0" aria-hidden="true" />
      <GridSquares count={16} seed={11} />

      <div className="cta-img relative h-[92vh] min-h-[620px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0,#000_24%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0,#000_24%)] min-[761px]:absolute min-[761px]:inset-x-0 min-[761px]:bottom-0 min-[761px]:h-[78%] min-[761px]:min-h-0">
        <Image
          id="ctaImg"
          src={night}
          alt="Ay ışığında kiraz çiçekli vadi"
          sizes="100vw"
          className="h-[118%] w-full max-w-none object-cover object-[30%_60%] min-[761px]:object-[center_60%]"
        />
      </div>

      <Petals />

      <div
        id="ctaCard"
        className="absolute left-1/2 top-[120px] z-[4] w-[min(680px,calc(100%-32px))] -translate-x-1/2 rounded-[26px] border border-white/70 bg-[linear-gradient(to_bottom,rgba(255,255,255,.96)_0%,rgba(255,255,255,.75)_35%,rgba(255,255,255,.12)_100%)] px-[18px] pb-[42px] pt-[34px] text-center shadow-[0_30px_60px_rgba(10,20,60,.18)] backdrop-blur-[16px] backdrop-saturate-[1.1] min-[761px]:top-[30%] min-[761px]:px-7 min-[761px]:pb-[54px] min-[761px]:pt-[46px]"
      >
        <span className="pill">İletişime geçin</span>
        <Split className="h2 mb-2.5 mt-4 !text-[clamp(24px,2.8vw,38px)] text-ink">
          Kendinize ayırdığınız her saat <em>değerli.</em>
        </Split>
        <p className="reveal mb-5 text-sm text-[#1d2230]">
          Uygun bir saat seçin, ilk görüşmede neye ihtiyacınız olduğunu birlikte konuşalım.
        </p>
        <div className="reveal flex flex-wrap justify-center gap-2">
          <TrackedLink
            href="/appointment"
            title="Hemen Randevu Al"
            event="click_appointment"
            eventSource="contact_section"
            className="btn"
          >
            Randevu Al
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
          <TrackedLink
            href="/contact"
            title="İletişim Formuna Git"
            event="click_contact"
            eventSource="contact_section"
            className="btn-ghost"
          >
            Bana Ulaşın
          </TrackedLink>
        </div>
        <div className="reveal mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[12px] text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,.4)]">
          <TrackedAnchor href="tel:+905448322091" title="Arayın" event="click_phone" eventSource="contact_section" className="hover:underline">
            +90 (544) 832 20 91
          </TrackedAnchor>
          <TrackedAnchor
            href="mailto:psk.lokmanylmz@gmail.com"
            title="E-posta Gönderin"
            event="click_email"
            eventSource="contact_section"
            className="hover:underline"
          >
            psk.lokmanylmz@gmail.com
          </TrackedAnchor>
          <span>Cumhuriyet Mah. 93. Sk. No:21 D:12, Atakum</span>
        </div>
      </div>
    </section>
  );
}
