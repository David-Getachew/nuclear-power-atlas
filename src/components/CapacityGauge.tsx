import { useRef } from 'react';

interface CapacityGaugeProps {
  capacityMW: number;
  maxMW?: number;
  size?: number;
}

export default function CapacityGauge({ capacityMW, maxMW = 3000, size = 180 }: CapacityGaugeProps) {
  const arcRef = useRef<SVGCircleElement>(null);

  const cx = size / 2;
  const cy = size / 2;
  const radius = (size / 2) - 18;
  const circumference = 2 * Math.PI * radius;
  // Arc spans 270 degrees (from 135° to 405°, i.e., start at bottom-left)
  const arcLength = circumference * 0.75;
  const fraction = Math.min(capacityMW / maxMW, 1);
  const filledLength = arcLength * fraction;

  // strokeDasharray: filled arc, then gap, then rest of circle hidden
  const dashArray = `${filledLength} ${circumference - filledLength}`;
  // Offset so arc starts at 135° (bottom-left). 0° is right (3 o'clock), so 135° = circumference * (135/360)
  const dashOffset = circumference * (1 - 135 / 360);

  const gradientId = `gauge-grad-${capacityMW}`;

  const pct = Math.round(fraction * 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="60%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          {/* Background track */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#27272a"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${circumference - arcLength}`}
            strokeDashoffset={dashOffset}
            transform={`rotate(0 ${cx} ${cy})`}
          />

          {/* Filled arc */}
          <circle
            ref={arcRef}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={dashArray}
            strokeDashoffset={dashOffset}
            style={{
              transition: 'stroke-dasharray 1s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />

          {/* Tick marks */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const angle = (135 + t * 270) * (Math.PI / 180);
            const innerR = radius - 10;
            const outerR = radius + 4;
            return (
              <line
                key={i}
                x1={cx + innerR * Math.cos(angle)}
                y1={cy + innerR * Math.sin(angle)}
                x2={cx + outerR * Math.cos(angle)}
                y2={cy + outerR * Math.sin(angle)}
                stroke="#52525b"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}

          {/* Center text */}
          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="26"
            fontWeight="700"
            fontFamily="Outfit, sans-serif"
          >
            {capacityMW.toLocaleString()}
          </text>
          <text
            x={cx}
            y={cy + 12}
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="11"
            fontFamily="Outfit, sans-serif"
            letterSpacing="2"
          >
            MW
          </text>
          <text
            x={cx}
            y={cy + 30}
            textAnchor="middle"
            fill="#f97316"
            fontSize="13"
            fontWeight="600"
            fontFamily="Outfit, sans-serif"
          >
            {pct}% of max
          </text>
        </svg>

        {/* Min/max labels */}
        <span
          className="absolute text-xs text-slate-500 font-light"
          style={{ bottom: 20, left: 6 }}
        >
          0
        </span>
        <span
          className="absolute text-xs text-slate-500 font-light"
          style={{ bottom: 20, right: 6 }}
        >
          {(maxMW / 1000).toFixed(0)}GW
        </span>
      </div>

      <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">
        Capacity Output
      </div>
    </div>
  );
}
