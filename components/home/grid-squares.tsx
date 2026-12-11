/**
 * Bölümlerin üst kısmında yanıp sönen silik kare ızgarası.
 * Konumlar sabit bir tohumla üretilir; sunucu ve istemci aynı çıktıyı verir.
 */
export function GridSquares({ count, seed = 1 }: { count: number; seed?: number }) {
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const squares = Array.from({ length: count }, (_, i) => ({
    key: i,
    left: Math.floor(rand() * 30) * 48 - 10,
    top: Math.floor(rand() * 6) * 48 + 6,
    delay: (rand() * 4).toFixed(2),
    duration: (3.6 + rand() * 3).toFixed(2)
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[42%] overflow-hidden [mask-image:linear-gradient(#000,transparent)] [-webkit-mask-image:linear-gradient(#000,transparent)]"
    >
      <div className="absolute left-1/2 top-0 h-full w-[1440px] -translate-x-1/2">
        {squares.map((sq) => (
          <span
            key={sq.key}
            className="grid-square"
            style={{
              left: sq.left,
              top: sq.top,
              animationDelay: `${sq.delay}s`,
              animationDuration: `${sq.duration}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
