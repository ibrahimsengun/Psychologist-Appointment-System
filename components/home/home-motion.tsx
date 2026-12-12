'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * Ana sayfanın tüm hareketleri: Lenis yumuşak kaydırma, açılış yakınlaşması,
 * kelime kelime başlıklar, paralaks, sabitlenen istatistik bölümü ve sayaçlar.
 * Sayfadan çıkınca her şeyi geri alır.
 */
export default function HomeMotion() {
  // useLayoutEffect: sayfadan çıkarken temizlik, React bölümleri DOM'dan silmeden önce çalışır.
  // Aksi halde ScrollTrigger'ın sabitleme sarmalayıcısı (pin-spacer) yüzünden silme hata verir.
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const html = document.documentElement;
    const app = document.querySelector<HTMLElement>('.site-v2');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      html.classList.remove('home-intro');
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Sayfa içi bağlantılar Lenis ile kaysın
    const onAnchorClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#' || !document.querySelector(id)) return;
      e.preventDefault();
      lenis.scrollTo(id, { duration: 1.6 });
    };
    document.addEventListener('click', onAnchorClick);

    const ctx = gsap.context(() => {});
    let mm: gsap.MatchMedia | undefined;

    const setCounters = (p: number) => {
      document.querySelectorAll<HTMLElement>('#stats .card b').forEach((b) => {
        const to = Number(b.dataset.to);
        const dec = Number(b.dataset.dec);
        b.textContent =
          (to * p).toLocaleString('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) +
          (b.dataset.suf ?? '');
      });
    };

    const setupScroll = () =>
      ctx.add(() => {
        // Hero paralaks
        const heroScroll = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('#heroTitle', { yPercent: -60, ease: 'none', scrollTrigger: heroScroll });
        document.querySelectorAll<HTMLElement>('#hero [data-par]').forEach((el) => {
          gsap.to(el, { y: Number(el.dataset.par) * 2, ease: 'none', scrollTrigger: heroScroll });
        });
        gsap.to('.hero-media', { yPercent: 8, ease: 'none', scrollTrigger: heroScroll });

        // Genel belirmeler
        gsap.utils.toArray<HTMLElement>('main .reveal').forEach((el) => {
          gsap.from(el, { opacity: 0, y: 16, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
        });
        gsap.utils.toArray<HTMLElement>('main .split:not(.hero-title)').forEach((el) => {
          gsap.from(el.querySelectorAll('.w'), {
            opacity: 0,
            y: 22,
            filter: 'blur(8px)',
            duration: 0.9,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%' }
          });
        });
        gsap.utils.toArray<HTMLElement>('main .card-reveal').forEach((el, i) => {
          gsap.from(el, {
            opacity: 0,
            y: 40,
            duration: 0.9,
            delay: (i % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          });
        });

        mm = gsap.matchMedia();
        mm.add('(min-width: 901px)', () => {
          gsap.from('#stats .card', { y: 40, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: '#stats .cards', start: 'top 70%' } });
          const proxy = { p: 0 };
          setCounters(0);
          gsap
            .timeline({ scrollTrigger: { trigger: '#stats', start: 'top top', end: '+=120%', pin: true, scrub: 1 } })
            .to(proxy, { p: 1, ease: 'none', onUpdate: () => setCounters(proxy.p) }, 0)
            .fromTo('#tree', { yPercent: 75 }, { yPercent: 6, ease: 'none' }, 0);
        });
        mm.add('(max-width: 900px)', () => {
          gsap.from('#stats .card', { y: 30, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: '#stats .cards', start: 'top 85%' } });
          const proxy = { p: 0 };
          setCounters(0);
          gsap.to(proxy, {
            p: 1,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => setCounters(proxy.p),
            scrollTrigger: { trigger: '#stats .cards', start: 'top 80%' }
          });
          gsap.fromTo('#tree', { yPercent: 40 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#stats', start: 'top bottom', end: 'bottom bottom', scrub: true } });
        });
        mm.add('(min-width: 761px)', () => {
          gsap.from('#loop .panel-in', { y: 120, opacity: 0, duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: '#loop', start: 'top 60%' } });
          gsap.to('.loop-cloud', { x: 60, ease: 'none', scrollTrigger: { trigger: '#loop', start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        mm.add('(max-width: 760px)', () => {
          gsap.utils.toArray<HTMLElement>('#loop .panel').forEach((panel) => {
            gsap.from(panel.querySelectorAll('.panel-in > *'), { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, scrollTrigger: { trigger: panel, start: 'top 85%' } });
          });
        });

        // CTA
        gsap.fromTo('#ctaImg', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#cta', start: 'top bottom', end: 'bottom bottom', scrub: true } });
        gsap.from('#ctaCard', { y: 80, scale: 0.94, opacity: 0, filter: 'blur(10px)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '#cta', start: 'top 60%' } });

        ScrollTrigger.refresh();
      });

    // Açılış: sayfa bulanık manzaradan yakınlaşarak tam ekrana gelir
    lenis.stop();
    window.scrollTo(0, 0);
    const heroWords = document.querySelectorAll('#hero .hero-title .w');
    ctx.add(() => {
      gsap.set(heroWords, { opacity: 0, y: 24, filter: 'blur(10px)' });
      gsap.set('#hero .hero-sub', { opacity: 0, y: 16 });
      gsap.set('header', { opacity: 0, y: -16 });
      html.classList.remove('home-intro');
      html.classList.add('home-intro-bg');

      gsap
        .timeline({
          delay: 0.25,
          onComplete: () => {
            html.classList.remove('home-intro-bg');
            if (app) gsap.set(app, { clearProps: 'transform,borderRadius' });
            lenis.start();
            setupScroll();
          }
        })
        .fromTo(app, { scale: 0.9, borderRadius: 28 }, { scale: 1, borderRadius: 0, duration: 1.4, ease: 'expo.inOut' })
        .to('header', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=.5')
        .to(heroWords, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.07, ease: 'power3.out' }, '-=.7')
        .to('#hero .hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=.6')
        .from('.cloud-l', { x: -120, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.4)
        .from('.cloud-r', { x: 120, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.4)
        .from('#heroGlass .glass', { opacity: 0, scale: 0.6, duration: 0.6, stagger: { each: 0.05, from: 'random' }, ease: 'back.out(2)' }, '-=1');

      // Yanıp sönen cam kareler
      gsap.utils.toArray<HTMLElement>('#heroGlass .glass').forEach((g) => {
        gsap.to(g, {
          opacity: 0.15,
          duration: 0.9,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: 1.8 + Math.random() * 3,
          repeatDelay: 1 + Math.random() * 3
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      document.removeEventListener('click', onAnchorClick);
      mm?.revert();
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      html.classList.remove('home-intro', 'home-intro-bg');
      if (app) gsap.set(app, { clearProps: 'transform,borderRadius' });
      gsap.set('header', { clearProps: 'opacity,transform' });
    };
  }, []);

  return null;
}
