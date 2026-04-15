"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from "recharts";

interface CategoryChartProps {
  categoryScores: Record<string, number>;
}

export function CategoryChart({ categoryScores }: CategoryChartProps) {
  const data = Object.entries(categoryScores).map(([name, score]) => ({
    name: name.length > 14 ? name.substring(0, 14) + "…" : name,
    fullName: name,
    score,
  }));

  const getBarColor = (score: number) => {
    if (score >= 70) return "#01b574";
    if (score >= 40) return "#ffb547";
    return "#ee5d50";
  };

  interface TooltipProps {
    active?: boolean;
    payload?: Array<{ payload: { fullName: string; score: number } }>;
  }

  const CustomTooltip = ({ active, payload }: TooltipProps) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-[#111c44] border border-white/10 rounded-xl p-3 shadow-xl text-xs">
          <p className="text-white font-semibold mb-1">{d.fullName}</p>
          <p className="font-bold text-lg" style={{ color: getBarColor(d.score) }}>
            {d.score}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl border border-white/6 bg-[#111c44] p-6">
      <div className="mb-1">
        <h3 className="text-base font-bold text-white">Category Breakdown</h3>
      </div>
      <p className="text-xs text-[#a3aed0] mb-5">Readiness score by security domain</p>

      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16, top: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fill: "#a3aed0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              dataKey="name"
              type="category"
              width={90}
              tick={{ fill: "#a3aed0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={12}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
