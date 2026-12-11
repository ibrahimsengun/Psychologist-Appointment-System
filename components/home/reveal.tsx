'use client';

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

interface RevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Gecikme (ms) */
  delay?: number;
  /** Başlangıçtaki dikey kayma (px) */
  y?: number;
  /** Başlangıçtaki bulanıklık (px) */
  blur?: number;
  id?: string;
}

/**
 * Öğe ekrana girince yumuşakça görünür hale gelir.
 * JS yüklenmezse veya hareket azaltılmışsa içerik yine görünür kalır (CSS tarafı).
 */
export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, y = 24, blur = 0, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-y': `${y}px`,
    '--reveal-blur': `${blur}px`
  } as CSSProperties;

  return (
    <Tag ref={ref} id={id} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
