import { NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 px-8 py-2 flex items-center gap-6">
      {/* Brand mark */}
      <div className="flex items-center gap-2 mr-4">
        <svg width="16" height="16" viewBox="0 0 28 28" fill="none" className="text-rose-600 shrink-0">
          <circle cx="14" cy="14" r="4" fill="currentColor" />
          <circle cx="14" cy="14" r="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
        <span className="text-xs font-semibold text-zinc-500 tracking-widest uppercase">Nuclear Atlas</span>
      </div>

      <div className="flex items-center gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `text-xs font-semibold px-3 py-1.5 rounded transition-all duration-150 ${
              isActive
                ? 'text-amber-500 bg-amber-500/10'
                : 'text-slate-500 hover:text-slate-300 hover:bg-zinc-800'
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/docs"
          className={({ isActive }) =>
            `text-xs font-semibold px-3 py-1.5 rounded transition-all duration-150 ${
              isActive
                ? 'text-amber-500 bg-amber-500/10'
                : 'text-slate-500 hover:text-slate-300 hover:bg-zinc-800'
            }`
          }
        >
          Docs
        </NavLink>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500" />
        </span>
        <span className="text-[10px] text-zinc-600 font-mono tracking-widest">LIVE · 2026</span>
      </div>
    </nav>
  );
}
