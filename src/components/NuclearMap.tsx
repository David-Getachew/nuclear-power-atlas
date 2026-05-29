import { useState } from 'react';
import type { Deal } from '../data/deals';
import { CORP_COLORS } from '../data/deals';

// Simplified continental US SVG path (Albers-like projection, viewBox 0 0 100 60)
const US_PATH = `
M 8,18 L 10,15 L 14,13 L 18,11 L 22,10 L 26,10 L 30,9 L 34,8 L 38,9 L 42,9
L 46,10 L 50,10 L 54,10 L 58,10 L 62,10 L 66,11 L 70,11 L 74,12 L 78,13
L 80,14 L 82,15 L 84,16 L 85,18 L 85,20 L 84,22 L 82,23 L 80,24 L 78,24
L 76,25 L 74,26 L 72,27 L 70,28 L 68,29 L 66,30 L 65,32 L 64,34 L 63,36
L 62,38 L 61,40 L 60,42 L 58,43 L 56,44 L 54,44 L 52,44 L 50,44 L 48,44
L 46,44 L 44,44 L 42,43 L 40,42 L 38,42 L 36,42 L 34,42 L 32,41 L 30,40
L 28,39 L 26,38 L 24,37 L 22,36 L 20,35 L 18,34 L 16,33 L 14,31 L 12,29
L 10,27 L 9,25 L 8,23 L 8,20 Z
`;

// State borders (simplified polylines for visual texture)
const STATE_LINES = [
  'M 30,10 L 30,40',  // roughly ND/SD down
  'M 46,10 L 46,42',  // MN/WI area
  'M 62,11 L 62,42',  // IN/OH area
  'M 8,25 L 85,25',   // horizontal mid-line
  'M 8,33 L 62,33',   // southern mid
  'M 22,10 L 20,35',  // western vertical
  'M 54,10 L 56,44',  // eastern
  'M 38,9 L 38,44',   // central
];

const CORP_LABELS: Record<string, string> = {
  Microsoft: 'MSFT',
  'Amazon AWS': 'AMZN',
  Meta: 'META',
  Google: 'GOOGL',
};

interface NuclearMapProps {
  deals: Deal[];
  selected: Deal | null;
  onSelect: (deal: Deal) => void;
  filterCorp: string | null;
}

export default function NuclearMap({ deals, selected, onSelect, filterCorp }: NuclearMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full bg-zinc-950 overflow-hidden">
      {/* SVG map */}
      <svg
        viewBox="0 0 100 60"
        className="w-full h-full"
        style={{ display: 'block' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Subtle grid pattern */}
          <pattern id="mapGrid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#be123c" strokeWidth="0.08" opacity="0.3" />
          </pattern>

          {/* Gradient for glow effects */}
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          {deals.map((d) => (
            <radialGradient key={`grad-${d.id}`} id={`glow-${d.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={CORP_COLORS[d.corp] ?? '#f59e0b'} stopOpacity="0.5" />
              <stop offset="100%" stopColor={CORP_COLORS[d.corp] ?? '#f59e0b'} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {/* Background */}
        <rect width="100" height="60" fill="#09090b" />
        <rect width="100" height="60" fill="url(#mapGrid)" />

        {/* US silhouette shadow */}
        <path
          d={US_PATH}
          fill="#1a0a0a"
          stroke="none"
          transform="translate(0.3, 0.3)"
        />

        {/* US silhouette */}
        <path
          d={US_PATH}
          fill="#18181b"
          stroke="#be123c"
          strokeWidth="0.3"
          strokeLinejoin="round"
        />

        {/* State texture lines */}
        {STATE_LINES.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#be123c"
            strokeWidth="0.08"
            opacity="0.2"
            strokeDasharray="0.5 0.5"
          />
        ))}

        {/* Connection lines between nodes */}
        {deals.length > 1 && deals.map((d, i) =>
          deals.slice(i + 1).map((d2) => (
            <line
              key={`conn-${d.id}-${d2.id}`}
              x1={d.x}
              y1={d.y}
              x2={d2.x}
              y2={d2.y}
              stroke="#be123c"
              strokeWidth="0.15"
              opacity="0.15"
              strokeDasharray="1 1.5"
            />
          ))
        )}

        {/* Deal nodes */}
        {deals.map((deal) => {
          const isSelected = selected?.id === deal.id;
          const isHovered = hovered === deal.id;
          const isFiltered = filterCorp !== null && filterCorp !== deal.corp;
          const color = CORP_COLORS[deal.corp] ?? '#f59e0b';
          const nodeSize = isSelected ? 2.2 : isHovered ? 2 : 1.6;
          const opacity = isFiltered ? 0.15 : 1;
          const cx = deal.x;
          const cy = deal.y;

          return (
            <g
              key={deal.id}
              style={{ cursor: 'pointer', opacity, transition: 'opacity 0.3s' }}
              onClick={() => onSelect(deal)}
              onMouseEnter={() => setHovered(deal.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Glow backdrop */}
              {(isSelected || isHovered) && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={8}
                  fill={`url(#glow-${deal.id})`}
                />
              )}

              {/* Outer pulse ring 1 — CSS animation via inline style */}
              <circle
                cx={cx}
                cy={cy}
                r={nodeSize * 2.5}
                fill="none"
                stroke={color}
                strokeWidth="0.3"
                opacity="0.5"
                style={{
                  animation: `mapPing 1.8s cubic-bezier(0,0,0.2,1) infinite`,
                  transformOrigin: `${cx}px ${cy}px`,
                }}
              />

              {/* Outer pulse ring 2 — offset */}
              <circle
                cx={cx}
                cy={cy}
                r={nodeSize * 3.5}
                fill="none"
                stroke={color}
                strokeWidth="0.2"
                opacity="0.25"
                style={{
                  animation: `mapPing 1.8s cubic-bezier(0,0,0.2,1) 0.6s infinite`,
                  transformOrigin: `${cx}px ${cy}px`,
                }}
              />

              {/* Selection ring */}
              {isSelected && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={nodeSize + 1.5}
                  fill="none"
                  stroke={color}
                  strokeWidth="0.4"
                  opacity="0.8"
                />
              )}

              {/* Main node circle */}
              <circle
                cx={cx}
                cy={cy}
                r={nodeSize}
                fill={color}
                stroke={isSelected ? '#fff' : '#09090b'}
                strokeWidth="0.3"
              />

              {/* Inner highlight */}
              <circle
                cx={cx - nodeSize * 0.3}
                cy={cy - nodeSize * 0.3}
                r={nodeSize * 0.35}
                fill="white"
                opacity="0.25"
              />

              {/* Capacity MW arc indicator */}
              {isSelected && (() => {
                const r2 = nodeSize + 2.2;
                const frac = deal.capacityMW / 3000;
                const arcAngle = frac * 270 * (Math.PI / 180);
                const startAngle = -225 * (Math.PI / 180);
                const endAngle = startAngle + arcAngle;
                const x1 = cx + r2 * Math.cos(startAngle);
                const y1 = cy + r2 * Math.sin(startAngle);
                const x2 = cx + r2 * Math.cos(endAngle);
                const y2 = cy + r2 * Math.sin(endAngle);
                const large = arcAngle > Math.PI ? 1 : 0;
                return (
                  <path
                    d={`M ${x1} ${y1} A ${r2} ${r2} 0 ${large} 1 ${x2} ${y2}`}
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="0.5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                );
              })()}

              {/* Corp label */}
              {(isHovered || isSelected) && (
                <g>
                  {/* Label background */}
                  <rect
                    x={cx + nodeSize + 1}
                    y={cy - 2.2}
                    width={(CORP_LABELS[deal.corp]?.length ?? 4) * 1.6 + 2}
                    height="4.5"
                    rx="1"
                    fill="#09090b"
                    stroke={color}
                    strokeWidth="0.2"
                    opacity="0.9"
                  />
                  <text
                    x={cx + nodeSize + 2}
                    y={cy + 0.8}
                    fontSize="2.5"
                    fill={color}
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                    letterSpacing="0.1"
                  >
                    {CORP_LABELS[deal.corp] ?? deal.corp}
                  </text>
                  {/* MW sub-label */}
                  <text
                    x={cx + nodeSize + 2}
                    y={cy - 0.8}
                    fontSize="1.8"
                    fill="#94a3b8"
                    fontFamily="Outfit, sans-serif"
                  >
                    {deal.capacityMW}MW
                  </text>
                </g>
              )}

              {/* Dot only label when not hovered */}
              {!isHovered && !isSelected && (
                <text
                  x={cx}
                  y={cy - nodeSize - 0.8}
                  fontSize="1.6"
                  fill={color}
                  textAnchor="middle"
                  fontFamily="Outfit, sans-serif"
                  opacity="0.7"
                >
                  {CORP_LABELS[deal.corp]}
                </text>
              )}
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(3, 47)">
          <rect x="0" y="-1" width="30" height="11" rx="1" fill="#09090b" stroke="#27272a" strokeWidth="0.2" />
          <text x="1.5" y="2.5" fontSize="1.8" fill="#71717a" fontFamily="Outfit" letterSpacing="0.1">INFRASTRUCTURE NODES</text>
          {Object.entries(CORP_COLORS).map(([corp, color], i) => (
            <g key={corp} transform={`translate(${i * 7.2}, 5.5)`}>
              <circle cx="1" cy="0" r="1" fill={color} />
              <text x="2.5" y="0.7" fontSize="1.6" fill="#a1a1aa" fontFamily="Outfit">{CORP_LABELS[corp]}</text>
            </g>
          ))}
        </g>

        {/* Coordinate grid labels */}
        <text x="97" y="3" fontSize="1.5" fill="#3f3f46" textAnchor="end" fontFamily="Outfit">US CONTINENTAL</text>
        <text x="97" y="5.5" fontSize="1.5" fill="#3f3f46" textAnchor="end" fontFamily="Outfit">2025–2026 DEALS</text>
      </svg>

      {/* Inline keyframes for SVG animations */}
      <style>{`
        @keyframes mapPing {
          0% { transform: scale(1); opacity: 0.7; }
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
