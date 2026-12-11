/** Yukarıdan süzülen pembe yapraklar (yalnızca süs). Değerler sabit tohumla üretilir. */
export function Petals({ count = 18 }: { count?: number }) {
  let s = 42;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const petals = Array.from({ length: count }, (_, i) => ({
    key: i,
    left: `${(rand() * 100).toFixed(1)}%`,
    dx: `${Math.round(rand() * 160 - 80)}px`,
    duration: `${(9 + rand() * 9).toFixed(1)}s`,
    delay: `${(-rand() * 15).toFixed(1)}s`,
    scale: (0.6 + rand() * 0.8).toFixed(2)
  }));

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.key}
          className="petal"
          style={
            {
              left: p.left,
              '--dx': p.dx,
              animationDuration: p.duration,
              animationDelay: p.delay,
              scale: p.scale
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
