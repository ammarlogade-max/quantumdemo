import { useEffect, useRef, useState } from 'react';

interface CounterStatProps {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  valueColorClass?: string;
}

export function CounterStat({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
  label,
  valueColorClass = 'text-[#0F172A]',
}: CounterStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const duration = 900;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.max(0, Math.min(1, (now - start) / duration));
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(target * eased);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplay(target);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-IN');

  return (
    <div ref={ref} className="px-4 py-3 sm:py-4 text-center sm:text-left">
      <div className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums ${valueColorClass}`}>
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">{label}</div>
    </div>
  );
}
