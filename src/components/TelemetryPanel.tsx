import { AnimatePresence, motion } from 'framer-motion';
import type { Deal } from '../data/deals';
import DealCard from './DealCard';
import CapacityGauge from './CapacityGauge';

interface TelemetryPanelProps {
  selected: Deal | null;
}

function EmptyState() {
  return (
    <motion.div
      key="empty"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-full text-center px-8"
    >
      {/* Radar animation */}
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 rounded-full border border-rose-700 opacity-20" />
        <div className="absolute inset-2 rounded-full border border-rose-700 opacity-15" />
        <div className="absolute inset-4 rounded-full border border-rose-700 opacity-10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-rose-700">
            <circle cx="14" cy="14" r="4" fill="currentColor" opacity="0.4" />
            <line x1="14" y1="2" x2="14" y2="26" stroke="currentColor" strokeWidth="1" opacity="0.3" />
            <line x1="2" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          </svg>
        </div>
        {/* Sweep line */}
        <div
          className="absolute inset-0 rounded-full overflow-hidden"
          style={{ animation: 'spin 3s linear infinite' }}
        >
          <div
            className="absolute top-1/2 left-1/2 w-full h-px origin-left"
            style={{
              background: 'linear-gradient(90deg, #be123c, transparent)',
              transform: 'rotate(0deg)',
            }}
          />
        </div>
      </div>

      <p className="text-rose-700 text-xs font-semibold uppercase tracking-widest mb-2">
        Awaiting Node Selection
      </p>
      <p className="text-slate-600 text-sm font-light leading-relaxed">
        Click any infrastructure node on the map to load telemetry data and deal intelligence.
      </p>
    </motion.div>
  );
}

export default function TelemetryPanel({ selected }: TelemetryPanelProps) {
  return (
    <div className="flex flex-col h-full border-l border-rose-700 bg-zinc-950">
      {/* Panel header */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-zinc-800 shrink-0">
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${selected ? 'bg-amber-400' : 'bg-rose-800'} opacity-75`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${selected ? 'bg-amber-500' : 'bg-rose-700'}`} />
        </span>
        <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
          Deal Telemetry
        </span>
        {selected && (
          <span className="ml-auto text-xs text-amber-500 font-mono">
            {selected.corp.toUpperCase()}
          </span>
        )}
      </div>

      {/* Animated content area */}
      <div className="flex-1 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          {!selected ? (
            <EmptyState />
          ) : (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="p-5 space-y-5"
            >
              {/* Deal card */}
              <DealCard deal={selected} />

              {/* Capacity gauge */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex flex-col items-center">
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-3">
                  Capacity vs 3GW Theoretical Max
                </div>
                <CapacityGauge capacityMW={selected.capacityMW} />
              </div>

              {/* Timeline badge */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-3">
                  Deployment Timeline
                </div>
                <div className="relative">
                  {/* Track */}
                  <div className="h-1 bg-zinc-800 rounded-full relative">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-500"
                      style={{
                        width: `${Math.max(5, ((selected.targetDate - 2024) / (2035 - 2024)) * 100)}%`,
                        transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)',
                      }}
                    />
                    {/* Marker */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-amber-500 rounded-full border-2 border-zinc-900"
                      style={{
                        left: `${Math.max(5, ((selected.targetDate - 2024) / (2035 - 2024)) * 100)}%`,
                        transition: 'left 0.8s cubic-bezier(0.4,0,0.2,1)',
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-zinc-600 mt-2">
                    <span>2024</span>
                    <span className="text-amber-500 font-semibold">{selected.targetDate}</span>
                    <span>2035</span>
                  </div>
                </div>
              </div>

              {/* Grid supply impact */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">US Homes Powered</div>
                  <div className="text-base font-bold text-amber-400">
                    ~{Math.round((selected.capacityMW * 8760 * 0.9) / 10500 / 1000)}K
                  </div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">CO₂ Offset/yr</div>
                  <div className="text-base font-bold text-orange-400">
                    {(selected.capacityMW * 8760 * 0.9 * 0.386 / 1e6).toFixed(1)}MT
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
