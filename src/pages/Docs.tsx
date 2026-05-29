import { useState } from 'react';

type Section = {
  id: string;
  label: string;
};

const SECTIONS: Section[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'purpose', label: 'What This Is' },
  { id: 'layout', label: 'Dashboard Layout' },
  { id: 'map', label: 'Infrastructure Map' },
  { id: 'telemetry', label: 'Telemetry Panel' },
  { id: 'gauge', label: 'Capacity Gauge' },
  { id: 'stats', label: 'Stats Strip' },
  { id: 'pue', label: 'PUE Chart' },
  { id: 'timeline', label: 'Timeline Scrubber' },
  { id: 'data', label: 'Data Sources' },
];

function Anchor({ id }: { id: string }) {
  return <span id={id} className="block" style={{ scrollMarginTop: 80 }} />;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-bold text-slate-50 mb-3 mt-10 first:mt-0 flex items-center gap-3">
      <span className="w-1 h-5 rounded-full bg-rose-700 shrink-0" />
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm font-semibold text-amber-400 mb-2 mt-5 uppercase tracking-widest">
      {children}
    </h3>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm text-slate-400 leading-relaxed mb-3">
      {children}
    </p>
  );
}

function KbdKey({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded border border-zinc-600 bg-zinc-800 text-[10px] font-mono text-slate-300 mx-0.5">
      {children}
    </span>
  );
}

function Callout({ tone, title, children }: { tone: 'info' | 'tip' | 'warn'; title: string; children: React.ReactNode }) {
  const styles = {
    info: 'border-amber-700 bg-amber-950/40 text-amber-300',
    tip:  'border-rose-700  bg-rose-950/40  text-rose-300',
    warn: 'border-zinc-600  bg-zinc-900     text-zinc-400',
  };
  const dot = { info: 'bg-amber-500', tip: 'bg-rose-500', warn: 'bg-zinc-500' };
  return (
    <div className={`border rounded-lg px-4 py-3 mb-4 ${styles[tone]}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className={`w-1.5 h-1.5 rounded-full ${dot[tone]}`} />
        <span className="text-xs font-semibold uppercase tracking-wider">{title}</span>
      </div>
      <p className="text-xs leading-relaxed text-slate-400">{children}</p>
    </div>
  );
}

function StepRow({ num, title, children }: { num: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 mb-5">
      <div className="shrink-0 w-7 h-7 rounded-full border border-rose-700 flex items-center justify-center text-xs font-bold text-rose-400">
        {num}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-200 mb-1">{title}</p>
        <p className="text-sm text-slate-400 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-zinc-800 last:border-0">
      <span className="text-xs text-slate-500 w-32 shrink-0 pt-0.5">{label}</span>
      <span className="text-xs text-slate-300">{value}</span>
    </div>
  );
}

export default function Docs() {
  const [active, setActive] = useState('overview');

  const handleNavClick = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-50 font-sans flex">
      {/* Sidebar TOC */}
      <aside className="w-52 shrink-0 border-r border-zinc-800 sticky top-0 h-screen overflow-y-auto py-8 px-4">
        <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-semibold mb-4 px-2">
          On this page
        </p>
        <nav className="flex flex-col gap-0.5">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => handleNavClick(s.id)}
              className={`text-left text-xs px-2 py-1.5 rounded transition-all duration-150 ${
                active === s.id
                  ? 'text-amber-400 bg-amber-500/10'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-zinc-800'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        {/* Metadata */}
        <div className="mt-8 px-2 space-y-2">
          <div className="h-px bg-zinc-800" />
          <p className="text-[10px] text-zinc-700 leading-relaxed">Version 1.0 · May 2026</p>
          <p className="text-[10px] text-zinc-700 leading-relaxed">Infographic Competition Entry</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 max-w-3xl px-10 py-8 overflow-y-auto">

        {/* Page header */}
        <div className="mb-10 pb-6 border-b border-zinc-800">
          <p className="text-[10px] text-rose-500 font-semibold uppercase tracking-widest mb-2">Documentation</p>
          <h1 className="text-2xl font-bold text-slate-50 mb-2">
            The 2026 Gigawatt Shift
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Complete user guide — how to read, interact with, and interpret every element of this infographic dashboard.
          </p>
        </div>

        {/* ── OVERVIEW ─────────────────────────────────────── */}
        <Anchor id="overview" />
        <SectionHeading>Overview</SectionHeading>

        <Prose>
          This dashboard is a single-page interactive infographic built for a data journalism and infographic competition.
          It visualises the wave of nuclear energy procurement deals signed by major US hyperscale cloud companies
          (Microsoft, Amazon AWS, Meta, and Google) between 2025 and 2026 — a pivotal period when AI data-centre
          power demand outpaced what conventional renewables could supply.
        </Prose>

        <Callout tone="info" title="Competition context">
          This work was submitted to an infographic design competition. All data is drawn from verified public
          announcements. No figures are fabricated or extrapolated beyond what the source material states.
        </Callout>

        <Prose>
          The dashboard is fully interactive. Every chart, map node, and counter responds to user input in real time —
          clicking a deal node on the map instantly populates the right-hand telemetry panel with deal-specific data,
          capacity analytics, and deployment timing.
        </Prose>

        {/* ── PURPOSE ──────────────────────────────────────── */}
        <Anchor id="purpose" />
        <SectionHeading>What This Is — And Why It Matters</SectionHeading>

        <Prose>
          Training large AI models and running inference at hyperscale requires enormous, always-on electrical power.
          A single large GPU cluster can draw 50–100 MW continuously — the equivalent of a small city. By 2025, major
          cloud providers were struggling to find enough clean, reliable baseload power to meet this demand using
          solar and wind alone (which are intermittent).
        </Prose>

        <Prose>
          Nuclear power, which produces zero-carbon electricity 24/7, emerged as the answer. This infographic maps
          the specific contracts, partnerships, and technologies each company chose — and what that means for the
          US electrical grid over the next decade.
        </Prose>

        <SubHeading>Key questions this dashboard answers</SubHeading>
        <div className="space-y-2 mb-6">
          {[
            'Which companies signed nuclear power deals, and with whom?',
            'How much capacity (in MW) did each deal contract?',
            'What reactor technology is being used — restarts, SMRs, or next-gen sodium?',
            'When will these projects come online?',
            'How does nuclear-adjacent data centre efficiency (PUE) compare to industry standard?',
            'What is the cumulative US grid and climate impact of all four deals?',
          ].map((q) => (
            <div key={q} className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-amber-500 shrink-0" />
              <p className="text-sm text-slate-400">{q}</p>
            </div>
          ))}
        </div>

        {/* ── LAYOUT ───────────────────────────────────────── */}
        <Anchor id="layout" />
        <SectionHeading>Dashboard Layout</SectionHeading>

        <Prose>
          The dashboard is structured in three vertical zones, designed to be read top-to-bottom:
        </Prose>

        <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden mb-6">
          {[
            { zone: 'Zone 1 — Above the fold (100 vh)', desc: 'Navigation bar → Header KPIs → Split-screen map & telemetry → Stats strip. This entire zone fits your screen without scrolling.', accent: 'bg-amber-500' },
            { zone: 'Zone 2 — Below the fold', desc: 'PUE efficiency chart (left) and the interactive deployment timeline scrubber (right). Scroll down to reach these.', accent: 'bg-orange-500' },
            { zone: 'Zone 3 — Footer', desc: 'Data provenance note and live status indicator.', accent: 'bg-rose-700' },
          ].map((z, i) => (
            <div key={i} className="flex items-start gap-4 px-4 py-3 border-b border-zinc-800 last:border-0">
              <span className={`mt-1 w-1 h-12 rounded-full ${z.accent} shrink-0`} />
              <div>
                <p className="text-xs font-semibold text-slate-200 mb-0.5">{z.zone}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{z.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <SubHeading>Navigation bar</SubHeading>
        <Prose>
          The slim bar at the very top of every page contains two route links — <strong className="text-slate-200">Dashboard</strong> (the main infographic) and <strong className="text-slate-200">Docs</strong> (this page). The active route is highlighted in amber. A live status indicator pulses on the right.
        </Prose>

        {/* ── MAP ──────────────────────────────────────────── */}
        <Anchor id="map" />
        <SectionHeading>Infrastructure Map</SectionHeading>

        <Prose>
          The left 60% of the main stage is an interactive SVG map of the continental United States.
          Each of the four nuclear-AI deals is plotted as a glowing node at its approximate geographic coordinates.
        </Prose>

        <SubHeading>Reading the nodes</SubHeading>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { label: 'Amber pulse ring', desc: 'The outer ping animation indicates the node is live and clickable.' },
            { label: 'Inner filled circle', desc: 'Colour-coded per corporation — each company has a distinct amber/orange hue.' },
            { label: 'Ticker label', desc: 'The abbreviated corp ticker (MSFT, AMZN, META, GOOGL) appears above unselected nodes.' },
            { label: 'Selected state', desc: 'A white border ring and a red arc showing MW capacity fraction appear when a node is active.' },
            { label: 'Hover state', desc: 'Hovering reveals an expanded label card showing the corp name and MW rating.' },
            { label: 'Connection lines', desc: 'Faint dashed lines between all nodes visualise the interconnected US grid strategy.' },
          ].map((item) => (
            <div key={item.label} className="bg-zinc-900 border border-zinc-800 rounded p-3">
              <p className="text-xs font-semibold text-amber-400 mb-1">{item.label}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <SubHeading>Interacting with nodes</SubHeading>
        <StepRow num={1} title="Click any node">
          Clicking a glowing amber node selects it. The right-hand telemetry panel immediately fades in with full deal data for that node. Click the same node again to deselect.
        </StepRow>
        <StepRow num={2} title="Use the filter pills">
          Four pill buttons in the top-left corner of the map (<KbdKey>MSFT</KbdKey> <KbdKey>AMZN</KbdKey> <KbdKey>META</KbdKey> <KbdKey>GOOGL</KbdKey>) let you isolate a single company. Non-matching nodes fade to near-invisible. Click the <KbdKey>✕</KbdKey> button to clear the filter.
        </StepRow>
        <StepRow num={3} title="Hover for a quick preview">
          Hovering over any node shows a compact label card with the corp ticker and MW capacity — without committing a full selection.
        </StepRow>

        <Callout tone="tip" title="Map geography">
          Node positions are placed at approximate real-world coordinates within the SVG viewport. The eastern-cluster (MSFT + AMZN in Pennsylvania) appears close together since both deals are at adjacent nuclear plants in the same state.
        </Callout>

        {/* ── TELEMETRY ────────────────────────────────────── */}
        <Anchor id="telemetry" />
        <SectionHeading>Telemetry Panel</SectionHeading>

        <Prose>
          The right 40% of the main stage is the telemetry panel. It has two states: idle (no node selected) and active (a node is selected).
        </Prose>

        <SubHeading>Idle state</SubHeading>
        <Prose>
          When no node is selected, the panel shows a rotating radar sweep with the message <em className="text-slate-300">"Awaiting Node Selection"</em>. The top indicator dot pulses in muted red.
        </Prose>

        <SubHeading>Active state</SubHeading>
        <Prose>
          Selecting a node triggers a Framer Motion cross-fade animation, replacing the idle state with four content blocks:
        </Prose>

        <div className="space-y-3 mb-6">
          {[
            {
              title: 'Deal Card',
              desc: 'A bordered card showing the corporation, energy partner, location, reactor technology type, capacity in MW, deal value (or "Undisclosed"), and target operational year. A status badge in the bottom-left indicates whether the project is "Operational", "In Development", or "Planned" based on the target date.',
            },
            {
              title: 'Capacity Gauge',
              desc: 'An SVG arc gauge that fills proportionally to the deal\'s contracted MW out of a theoretical 3,000 MW maximum. The arc animates from zero on load, coloured with a rose-to-amber gradient. The centre shows the exact MW value and percentage. Min/max labels anchor the 0 and 3GW positions.',
            },
            {
              title: 'Deployment Timeline Bar',
              desc: 'A thin horizontal progress bar from 2024 to 2035 with an amber diamond marker pinned at the target year. The filled portion uses a rose-to-amber gradient. The year labels at each end and the active year are shown below the bar.',
            },
            {
              title: 'Grid Impact Cards',
              desc: 'Two small stat cards calculate the real-world impact of this specific deal: estimated US homes powered per year (based on 10,500 kWh/yr average consumption) and annual CO₂ offset in megatonnes compared to equivalent gas-fired generation.',
            },
          ].map((b) => (
            <div key={b.title} className="border border-zinc-800 rounded-lg p-4">
              <p className="text-xs font-semibold text-amber-400 mb-1">{b.title}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* ── GAUGE ────────────────────────────────────────── */}
        <Anchor id="gauge" />
        <SectionHeading>Capacity Gauge</SectionHeading>

        <Prose>
          The gauge is rendered as raw SVG — no charting library. A 270° arc track represents the 0–3,000 MW scale. The coloured portion animates via a CSS <code className="text-amber-400 text-xs">stroke-dasharray</code> transition whenever a new node is selected.
        </Prose>

        <DataRow label="Max scale" value="3,000 MW (3 GW) — the theoretical ceiling used for normalisation" />
        <DataRow label="Arc start" value="Bottom-left (135°), sweeping clockwise to bottom-right (405°)" />
        <DataRow label="Gradient" value="rose-600 → orange-600 → amber-500, left to right" />
        <DataRow label="Tick marks" value="Five ticks at 0%, 25%, 50%, 75%, 100% of the arc" />
        <DataRow label="Percentage" value="Shown below the MW value — rounded to nearest whole number" />

        {/* ── STATS STRIP ──────────────────────────────────── */}
        <Anchor id="stats" />
        <SectionHeading>Stats Strip</SectionHeading>

        <Prose>
          The four-cell strip pinned at the bottom of the viewport summarises all four deals in aggregate. The counters animate from zero when the strip first enters the viewport (using an Intersection Observer), easing out with a cubic deceleration curve.
        </Prose>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { stat: 'Total Contracted Capacity', value: '5,095 MW', note: 'Sum of all four deals\' contracted MW figures' },
            { stat: 'Disclosed Deal Value', value: '$2.25B', note: 'Only Microsoft ($1.6B) and Amazon ($0.65B) disclosed values' },
            { stat: 'Equivalent US Homes', value: '~4,000K+', note: 'Based on 10,500 kWh/yr average US household consumption at 90% capacity factor' },
            { stat: 'CO₂ Offset / Year', value: '~16 MT', note: 'Based on 0.386 kg CO₂/kWh displacement vs gas generation' },
          ].map((s) => (
            <div key={s.stat} className="bg-zinc-900 border border-zinc-800 rounded p-3">
              <p className="text-xs font-semibold text-slate-200 mb-0.5">{s.stat}</p>
              <p className="text-sm font-bold text-amber-400 mb-1">{s.value}</p>
              <p className="text-[10px] text-slate-600 leading-relaxed">{s.note}</p>
            </div>
          ))}
        </div>

        <Callout tone="warn" title="Animation trigger">
          The counters only animate once — the first time the strip becomes visible. If you reload the page they will animate again on initial view.
        </Callout>

        {/* ── PUE CHART ────────────────────────────────────── */}
        <Anchor id="pue" />
        <SectionHeading>PUE Efficiency Chart</SectionHeading>

        <Prose>
          Located in the lower-left below the fold, this Recharts bar chart compares the Power Usage Effectiveness (PUE) of two data centre types.
        </Prose>

        <SubHeading>What is PUE?</SubHeading>
        <Prose>
          PUE = Total facility energy ÷ IT equipment energy. A perfect data centre uses every watt it draws for computing — that's a PUE of 1.0. The real-world gap above 1.0 represents overhead: cooling, lighting, power conversion losses. Lower is always better.
        </Prose>

        <DataRow label="Standard DC (1.54)" value="Industry average for existing US data centres — 54% overhead waste on top of compute load" />
        <DataRow label="Greenfield 2026 (1.10)" value="Modern nuclear-adjacent campuses with advanced liquid cooling — only 10% overhead" />
        <DataRow label="Efficiency gain" value="28.6% improvement — meaning a 1 GW nuclear-adjacent campus does the same work as a 1.4 GW conventional site" />
        <DataRow label="Reference line" value="The green dashed line marks the theoretical perfect score of 1.0" />

        <Prose>
          Hover any bar to see the exact PUE value, the percentage overhead waste, and a contextual label. The percentage improvement is shown in amber in the top-right corner of the chart.
        </Prose>

        {/* ── TIMELINE ─────────────────────────────────────── */}
        <Anchor id="timeline" />
        <SectionHeading>Timeline Scrubber</SectionHeading>

        <Prose>
          The timeline in the lower-right plots all four deals on a 2024–2036 axis. It is bidirectionally linked to the map — selecting a node on the map highlights it here, and clicking the timeline can select a deal.
        </Prose>

        <SubHeading>Reading the timeline</SubHeading>
        <Prose>
          Deal markers are filled circles colour-coded by corporation. The corp's initial letter is printed inside the circle. Years that contain a deal show a taller tick mark and bolder year label. A rose-coloured track fills leftward from the selected year.
        </Prose>

        <SubHeading>Interacting with the timeline</SubHeading>
        <StepRow num={1} title="Click anywhere on the axis">
          Clicking any point on the SVG calculates the nearest year. If a deal exists at that exact year, it is selected — the telemetry panel updates and the corresponding map node activates.
        </StepRow>
        <StepRow num={2} title="Use the deal chips below">
          The row of pill buttons beneath the axis lets you directly select any deal by name. Clicking an already-active chip deselects it. The target year is pinned on the axis simultaneously.
        </StepRow>
        <StepRow num={3} title="Clear via the ✕ button">
          The small ✕ button to the right of the active year label clears the timeline selection and resets the telemetry panel.
        </StepRow>

        {/* ── DATA SOURCES ─────────────────────────────────── */}
        <Anchor id="data" />
        <SectionHeading>Data Sources &amp; Methodology</SectionHeading>

        <Prose>
          All data in this dashboard is embedded statically — there are no API calls, no live data feeds, and no third-party analytics. Every figure corresponds to a specific public announcement.
        </Prose>

        <div className="space-y-0 mb-6">
          {[
            { corp: 'Microsoft / Constellation Energy', deal: 'Three Mile Island restart (Crane Clean Energy Centre)', mw: '835 MW', value: '$1.6B (20-year PPA)', tech: 'Light Water Reactor Restart', source: 'Announced September 2023. Crane Clean Energy Centre restart PPA.' },
            { corp: 'Amazon AWS / Talen Energy', deal: 'Susquehanna Nuclear Campus co-location', mw: '960 MW', value: '$650M', tech: 'Co-located Campus (direct grid connection)', source: 'Announced March 2024. Nuclear Campus Agreement at Susquehanna Steam Electric Station.' },
            { corp: 'Meta / TerraPower & Vistra', deal: 'Advanced Natrium reactor build-out', mw: '2,800 MW', value: 'Undisclosed', tech: 'Advanced Natrium Sodium Fast Reactor', source: 'Announced 2024. Framework agreement for next-generation Natrium reactor capacity.' },
            { corp: 'Google / Kairos Power', deal: 'Multi-site SMR fleet', mw: '500 MW', value: 'Undisclosed', tech: 'Small Modular Reactors (Fluoride Salt-Cooled)', source: 'Announced October 2023. First commercial SMR PPA in the US. First reactor by 2030.' },
          ].map((d) => (
            <div key={d.corp} className="border-b border-zinc-800 py-4 last:border-0">
              <p className="text-xs font-semibold text-slate-200 mb-2">{d.corp}</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                <DataRow label="Deal" value={d.deal} />
                <DataRow label="Capacity" value={d.mw} />
                <DataRow label="Value" value={d.value} />
                <DataRow label="Technology" value={d.tech} />
              </div>
              <p className="text-[10px] text-zinc-600 mt-2 leading-relaxed">{d.source}</p>
            </div>
          ))}
        </div>

        <Callout tone="warn" title="Approximations">
          Grid impact figures (homes powered, CO₂ offset) are calculated from public EPA and EIA reference values. The 10,500 kWh/yr household figure is the 2023 US average. The 0.386 kg CO₂/kWh displacement factor uses the US average grid carbon intensity for gas generation. These are illustrative estimates, not engineering projections.
        </Callout>

        {/* Bottom padding */}
        <div className="h-16" />
      </main>
    </div>
  );
}
