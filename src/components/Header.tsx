import { TOTAL_CAPACITY_MW } from '../data/deals';

export default function Header() {
  return (
    <header className="relative border-b border-rose-700 bg-zinc-950 px-8 py-3 overflow-hidden">
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(#be123c 1px, transparent 1px), linear-gradient(90deg, #be123c 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            {/* Reactor icon — raw SVG */}
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-amber-500 shrink-0">
              <circle cx="14" cy="14" r="4" fill="currentColor" />
              <circle cx="14" cy="14" r="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="14" cy="14" r="12" stroke="#be123c" strokeWidth="1" opacity="0.6" />
              <line x1="14" y1="2" x2="14" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="14" y1="22" x2="14" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="14" x2="6" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="22" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-500">
              Infographic Report · 2026
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-50 leading-tight">
            The{' '}
            <span className="text-amber-500">2026 Gigawatt Shift</span>
          </h1>
          <p className="text-sm font-light text-slate-400 mt-0.5 tracking-wide">
            Hyperscale AI &amp; The Nuclear Renaissance
          </p>
        </div>

        {/* Header stats */}
        <div className="flex gap-6 text-right">
          <div>
            <div className="text-xl font-bold text-amber-500">
              {(TOTAL_CAPACITY_MW / 1000).toFixed(1)}
              <span className="text-sm font-light text-slate-400 ml-1">GW</span>
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Total Contracted</div>
          </div>
          <div className="border-l border-rose-700 pl-6">
            <div className="text-xl font-bold text-orange-500">
              4
              <span className="text-sm font-light text-slate-400 ml-1">deals</span>
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Active Agreements</div>
          </div>
          <div className="border-l border-rose-700 pl-6">
            <div className="text-xl font-bold text-rose-400">
              $2.25
              <span className="text-sm font-light text-slate-400 ml-1">B</span>
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Disclosed Value</div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-rose-700 via-amber-500 to-transparent" />
    </header>
  );
}
