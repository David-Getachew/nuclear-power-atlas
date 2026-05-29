import type { Deal } from '../data/deals';

interface DealCardProps {
  deal: Deal;
}

const CORP_ACCENT: Record<string, string> = {
  Microsoft: 'border-amber-500',
  'Amazon AWS': 'border-orange-500',
  Meta: 'border-orange-400',
  Google: 'border-amber-400',
};

const CORP_TEXT: Record<string, string> = {
  Microsoft: 'text-amber-400',
  'Amazon AWS': 'text-orange-400',
  Meta: 'text-orange-300',
  Google: 'text-amber-300',
};

export default function DealCard({ deal }: DealCardProps) {
  const accentBorder = CORP_ACCENT[deal.corp] ?? 'border-amber-500';
  const accentText = CORP_TEXT[deal.corp] ?? 'text-amber-400';

  return (
    <div className={`bg-zinc-900 border border-rose-700 border-l-4 ${accentBorder} rounded-lg p-5 relative overflow-hidden`}>
      {/* Corp label */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className={`text-xs font-semibold uppercase tracking-widest ${accentText}`}>
            {deal.corp}
          </span>
          <h3 className="text-slate-50 font-bold text-lg leading-tight mt-0.5">
            {deal.partner}
          </h3>
        </div>
        <span className="text-xs text-slate-500 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 font-mono">
          Target: {deal.targetDate}
        </span>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-zinc-950 border border-zinc-800 rounded-md p-3">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Location</div>
          <div className="text-sm text-slate-200 font-medium leading-tight">{deal.location}</div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-md p-3">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Technology</div>
          <div className="text-sm text-slate-200 font-medium leading-tight">{deal.tech}</div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-md p-3">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Capacity</div>
          <div className="text-lg font-bold text-amber-500">
            {deal.capacityMW.toLocaleString()}
            <span className="text-sm text-slate-400 font-normal ml-1">MW</span>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-md p-3">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Deal Value</div>
          {deal.dealValueBillion !== null ? (
            <div className="text-lg font-bold text-orange-400">
              ${deal.dealValueBillion}
              <span className="text-sm text-slate-400 font-normal ml-1">B</span>
            </div>
          ) : (
            <div className="text-sm text-slate-500 italic">Undisclosed</div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-zinc-800">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
        </span>
        <span className="text-xs text-slate-500">
          {deal.targetDate <= 2026 ? 'Operational' : deal.targetDate <= 2028 ? 'In Development' : 'Planned'}
        </span>
        <span className="ml-auto text-xs text-zinc-600">ID: {deal.id}</span>
      </div>
    </div>
  );
}
