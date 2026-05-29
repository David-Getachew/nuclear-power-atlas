import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

const data = [
  {
    name: 'Standard\nData Center',
    shortName: 'Standard DC',
    pue: 1.54,
    color: '#ea580c',
    label: 'Industry Avg',
  },
  {
    name: 'Modern 2026\nGreenfield',
    shortName: 'Greenfield 2026',
    pue: 1.10,
    color: '#f59e0b',
    label: 'Nuclear-Adjacent',
  },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    const waste = ((d.pue - 1) * 100).toFixed(0);
    return (
      <div className="bg-zinc-900 border border-rose-700 rounded-lg p-3 text-sm">
        <p className="text-slate-50 font-semibold mb-1">{d.shortName}</p>
        <p className="text-amber-400 font-bold text-lg">PUE: {d.pue}</p>
        <p className="text-slate-400 text-xs mt-1">{waste}% overhead energy waste</p>
        <p className="text-slate-500 text-xs">{d.label}</p>
      </div>
    );
  }
  return null;
};

const CustomLabel = (props: any) => {
  const { x, y, width, value } = props;
  return (
    <text
      x={x + width / 2}
      y={y - 6}
      fill="#f8fafc"
      textAnchor="middle"
      fontSize={13}
      fontWeight={700}
      fontFamily="Outfit, sans-serif"
    >
      {value}
    </text>
  );
};

export default function PUEChart() {
  const improvement = (((1.54 - 1.10) / 1.54) * 100).toFixed(0);

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-slate-50 font-bold text-base">Power Usage Effectiveness (PUE)</h3>
          <p className="text-slate-500 text-xs mt-0.5">Lower is better — 1.0 = perfect efficiency</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-amber-500">{improvement}%</div>
          <div className="text-xs text-slate-500">efficiency gain</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={data}
          margin={{ top: 24, right: 20, left: 0, bottom: 0 }}
          barCategoryGap="40%"
        >
          <CartesianGrid
            vertical={false}
            stroke="#27272a"
            strokeWidth={1}
          />
          <XAxis
            dataKey="shortName"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'Outfit' }}
          />
          <YAxis
            domain={[1.0, 1.7]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#71717a', fontSize: 11, fontFamily: 'Outfit' }}
            tickCount={4}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f59e0b11' }} />
          <ReferenceLine
            y={1.0}
            stroke="#4ade80"
            strokeWidth={1}
            strokeDasharray="4 4"
            label={{ value: 'Perfect (1.0)', position: 'right', fill: '#4ade8066', fontSize: 10, fontFamily: 'Outfit' }}
          />
          <Bar dataKey="pue" radius={[4, 4, 0, 0]} maxBarSize={80}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            <LabelList dataKey="pue" content={<CustomLabel />} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="flex gap-6 mt-3 pt-3 border-t border-zinc-800">
        {data.map((d) => (
          <div key={d.shortName} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: d.color }} />
            <span className="text-xs text-slate-400">{d.shortName}</span>
            <span className="text-xs font-semibold ml-auto" style={{ color: d.color }}>{d.pue}</span>
          </div>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <div className="w-6 border-t border-dashed border-green-500 opacity-50" />
          <span className="text-xs text-slate-500">Target 1.0</span>
        </div>
      </div>
    </div>
  );
}
