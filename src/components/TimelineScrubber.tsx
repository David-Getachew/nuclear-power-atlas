import { useRef, useState } from 'react';
import type { Deal } from '../data/deals';
import { deals, CORP_COLORS } from '../data/deals';

const YEAR_START = 2024;
const YEAR_END = 2036;
const YEARS = Array.from({ length: YEAR_END - YEAR_START + 1 }, (_, i) => YEAR_START + i);

interface TimelineScrubberProps {
  selected: Deal | null;
  onSelect: (deal: Deal | null) => void;
}

export default function TimelineScrubber({ selected, onSelect }: TimelineScrubberProps) {
  const [activeYear, setActiveYear] = useState<number | null>(null);
  const trackRef = useRef<SVGRectElement>(null);

  const getYearPct = (year: number) =>
    (year - YEAR_START) / (YEAR_END - YEAR_START);

  const dealsForYear = (year: number) =>
    deals.filter((d) => d.targetDate === year);

  const handleTrackClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const year = Math.round(relX * (YEAR_END - YEAR_START) + YEAR_START);
    const clamped = Math.max(YEAR_START, Math.min(YEAR_END, year));
    setActiveYear(clamped);

    const matching = deals.find((d) => d.targetDate === clamped);
    if (matching) onSelect(matching);
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-slate-50 font-bold text-base">Deployment Timeline</h3>
          <p className="text-slate-500 text-xs mt-0.5">Click any year to highlight deals — 2026 through 2032</p>
        </div>
        {activeYear && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Selected:</span>
            <span className="text-amber-500 font-bold text-sm">{activeYear}</span>
            <button
              onClick={() => { setActiveYear(null); onSelect(null); }}
              className="text-xs text-zinc-600 hover:text-rose-400 transition-colors ml-1"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <svg
        width="100%"
        viewBox="0 0 800 80"
        preserveAspectRatio="xMidYMid meet"
        style={{ cursor: 'pointer', display: 'block', overflow: 'visible' }}
        onClick={handleTrackClick}
      >
        {/* Track background */}
        <rect ref={trackRef} x="20" y="38" width="760" height="4" rx="2" fill="#27272a" />

        {/* Filled track to active year */}
        {activeYear && (
          <rect
            x="20"
            y="38"
            width={760 * getYearPct(activeYear)}
            height="4"
            rx="2"
            fill="#be123c"
            style={{ transition: 'width 0.3s ease' }}
          />
        )}

        {/* Year ticks */}
        {YEARS.map((year) => {
          const x = 20 + 760 * getYearPct(year);
          const isActive = year === activeYear;
          const hasDeals = dealsForYear(year).length > 0;
          return (
            <g key={year}>
              <line
                x1={x}
                y1={hasDeals ? 30 : 34}
                x2={x}
                y2={hasDeals ? 50 : 46}
                stroke={isActive ? '#f59e0b' : hasDeals ? '#be123c' : '#3f3f46'}
                strokeWidth={hasDeals ? 2 : 1}
              />
              <text
                x={x}
                y={hasDeals ? 26 : 28}
                textAnchor="middle"
                fontSize={hasDeals ? 10 : 9}
                fontWeight={hasDeals ? 700 : 400}
                fill={isActive ? '#f59e0b' : hasDeals ? '#94a3b8' : '#52525b'}
                fontFamily="Outfit, sans-serif"
              >
                {year}
              </text>
            </g>
          );
        })}

        {/* Deal markers */}
        {deals.map((deal) => {
          const x = 20 + 760 * getYearPct(deal.targetDate);
          const color = CORP_COLORS[deal.corp] ?? '#f59e0b';
          const isSelected = selected?.id === deal.id;
          const isHighlighted = activeYear === deal.targetDate;

          return (
            <g key={deal.id}>
              {/* Outer pulse */}
              {(isSelected || isHighlighted) && (
                <circle
                  cx={x}
                  cy={40}
                  r={10}
                  fill={color}
                  opacity="0.15"
                />
              )}

              {/* Main marker */}
              <circle
                cx={x}
                cy={40}
                r={isSelected || isHighlighted ? 7 : 5}
                fill={color}
                stroke={isSelected ? '#fff' : '#09090b'}
                strokeWidth={isSelected ? 1.5 : 1}
                style={{ transition: 'r 0.2s ease' }}
              />

              {/* Corp initials */}
              <text
                x={x}
                y={43.5}
                textAnchor="middle"
                fontSize={isSelected || isHighlighted ? 5.5 : 4.5}
                fill="#09090b"
                fontWeight="700"
                fontFamily="Outfit, sans-serif"
              >
                {deal.corp[0]}
              </text>

              {/* Capacity label below */}
              {(isSelected || isHighlighted) && (
                <text
                  x={x}
                  y={62}
                  textAnchor="middle"
                  fontSize={8}
                  fill={color}
                  fontFamily="Outfit, sans-serif"
                  fontWeight="600"
                >
                  {deal.capacityMW}MW
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Deal chips */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-zinc-800">
        {deals.map((deal) => {
          const color = CORP_COLORS[deal.corp] ?? '#f59e0b';
          const isActive = selected?.id === deal.id;
          return (
            <button
              key={deal.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(isActive ? null : deal);
                setActiveYear(deal.targetDate);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200"
              style={{
                borderColor: isActive ? color : '#3f3f46',
                backgroundColor: isActive ? `${color}22` : 'transparent',
                color: isActive ? color : '#71717a',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {deal.corp}
              <span className="text-zinc-600 font-normal ml-1">{deal.targetDate}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
