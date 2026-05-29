import { useEffect, useRef, useState } from 'react';
import { TOTAL_CAPACITY_MW, TOTAL_DEAL_VALUE } from '../data/deals';

interface CounterProps {
  target: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  color?: string;
}

function AnimatedCounter({ target, duration = 2000, decimals = 0, prefix = '', suffix = '', color = 'text-amber-500' }: CounterProps) {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    startTimeRef.current = null;

    const step = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * target);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };

    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration]);

  return (
    <span className={`font-bold tabular-nums ${color}`}>
      {prefix}{value.toFixed(decimals)}{suffix}
    </span>
  );
}

const stats = [
  {
    label: 'Total Contracted Capacity',
    value: TOTAL_CAPACITY_MW,
    decimals: 0,
    suffix: ' MW',
    color: 'text-amber-500',
    subLabel: 'Across 4 active deals',
  },
  {
    label: 'Disclosed Deal Value',
    value: TOTAL_DEAL_VALUE,
    decimals: 2,
    prefix: '$',
    suffix: 'B',
    color: 'text-orange-400',
    subLabel: 'Amazon & Microsoft only',
  },
  {
    label: 'Equivalent US Homes',
    value: Math.round((TOTAL_CAPACITY_MW * 8760 * 0.9) / 10500 / 1000),
    decimals: 0,
    suffix: 'K+',
    color: 'text-rose-400',
    subLabel: 'Annual household coverage',
  },
  {
    label: 'CO₂ Offset / Year',
    value: parseFloat((TOTAL_CAPACITY_MW * 8760 * 0.9 * 0.386 / 1e6).toFixed(1)),
    decimals: 1,
    suffix: ' MT',
    color: 'text-amber-300',
    subLabel: 'vs equivalent gas generation',
  },
];

export default function StatsStrip() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-4 gap-px bg-rose-700">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="bg-zinc-950 px-5 py-3 relative overflow-hidden"
        >
          {/* Background number watermark */}
          <div
            className="absolute right-2 top-1 text-6xl font-black opacity-5 text-slate-50 select-none"
            aria-hidden="true"
          >
            {i + 1}
          </div>

          <div className="text-xs text-slate-500 uppercase tracking-widest mb-2 relative">
            {stat.label}
          </div>

          <div className="text-2xl relative">
            {visible ? (
              <AnimatedCounter
                target={stat.value}
                duration={1800 + i * 200}
                decimals={stat.decimals}
                prefix={stat.prefix}
                suffix={stat.suffix}
                color={stat.color}
              />
            ) : (
              <span className={`font-bold ${stat.color}`}>—</span>
            )}
          </div>

          <div className="text-xs text-slate-600 mt-1 relative">{stat.subLabel}</div>

          {/* Bottom accent */}
          <div
            className="absolute bottom-0 left-0 h-0.5 transition-all duration-[2s]"
            style={{
              width: visible ? '100%' : '0%',
              background: 'linear-gradient(90deg, #be123c, #f59e0b)',
              transitionDelay: `${i * 0.15}s`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
