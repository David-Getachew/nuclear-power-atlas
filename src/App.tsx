import { useState } from 'react';
import type { Deal } from './data/deals';
import { deals } from './data/deals';
import Header from './components/Header';
import NuclearMap from './components/NuclearMap';
import TelemetryPanel from './components/TelemetryPanel';
import PUEChart from './components/PUEChart';
import StatsStrip from './components/StatsStrip';
import TimelineScrubber from './components/TimelineScrubber';

export default function App() {
  const [selected, setSelected] = useState<Deal | null>(null);
  const [filterCorp, setFilterCorp] = useState<string | null>(null);

  const handleSelect = (deal: Deal) => {
    setSelected((prev) => (prev?.id === deal.id ? null : deal));
  };

  const handleTimelineSelect = (deal: Deal | null) => {
    setSelected(deal);
  };

  const toggleFilter = (corp: string) => {
    setFilterCorp((prev) => (prev === corp ? null : corp));
  };

  return (
    <div className="bg-zinc-950 text-slate-50 font-sans">
      {/* Above-the-fold: fills viewport minus nav bar */}
      <div className="flex flex-col overflow-hidden" style={{ height: 'calc(100vh - 36px)' }}>
        <Header />

        {/* Main stage — split screen, fills remaining space */}
        <div className="flex flex-1 min-h-0">
          {/* Left: Map (60%) */}
          <div className="relative" style={{ width: '60%' }}>
            <NuclearMap
              deals={deals}
              selected={selected}
              onSelect={handleSelect}
              filterCorp={filterCorp}
            />

            {/* Filter pills overlay */}
            <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
              {[...new Set(deals.map((d) => d.corp))].map((corp) => (
                <button
                  key={corp}
                  onClick={() => toggleFilter(corp)}
                  className={`
                    text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-all duration-200
                    ${filterCorp === corp
                      ? 'border-amber-500 bg-amber-500 text-zinc-950'
                      : 'border-zinc-700 bg-zinc-900/80 backdrop-blur-sm text-slate-400 hover:border-amber-500 hover:text-amber-400'}
                  `}
                >
                  {corp === 'Amazon AWS' ? 'AMZN' : corp === 'Microsoft' ? 'MSFT' : corp === 'Google' ? 'GOOGL' : corp.toUpperCase()}
                </button>
              ))}
              {filterCorp && (
                <button
                  onClick={() => setFilterCorp(null)}
                  className="text-[10px] px-1.5 py-0.5 rounded-full border border-rose-700 text-rose-400 hover:bg-rose-700/20 transition-all"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Map overlay instruction hint */}
            {!selected && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none">
                <div className="bg-zinc-900/90 border border-zinc-700 rounded-full px-3 py-1 text-[10px] text-slate-500 backdrop-blur-sm whitespace-nowrap">
                  Click a node to load deal intelligence
                </div>
              </div>
            )}
          </div>

          {/* Right: Telemetry panel (40%) — scrollable internally */}
          <div className="min-h-0 overflow-y-auto" style={{ width: '40%' }}>
            <TelemetryPanel selected={selected} />
          </div>
        </div>

        {/* Stats strip — pinned at bottom of viewport block */}
        <StatsStrip />
      </div>

      {/* Below-fold content — naturally scrollable */}
      <div className="grid grid-cols-2 border-t border-zinc-800">
        <div className="p-6 border-r border-zinc-800">
          <PUEChart />
        </div>
        <div className="p-6">
          <TimelineScrubber selected={selected} onSelect={handleTimelineSelect} />
        </div>
      </div>

      <footer className="border-t border-zinc-800 px-8 py-4 flex items-center justify-between">
        <div className="text-xs text-zinc-600">
          Data sourced from public corporate announcements · 2025–2026 · All figures approximate
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500" />
          </span>
          <span className="text-xs text-zinc-600 font-mono">LIVE INFOGRAPHIC · 2026</span>
        </div>
      </footer>
    </div>
  );
}
