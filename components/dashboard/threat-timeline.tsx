"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const threatData = [
  { month: "Jan", attacks: 45, blocked: 42, incidents: 3 },
  { month: "Feb", attacks: 52, blocked: 49, incidents: 3 },
  { month: "Mar", attacks: 61, blocked: 58, incidents: 3 },
  { month: "Apr", attacks: 58, blocked: 55, incidents: 3 },
  { month: "May", attacks: 72, blocked: 68, incidents: 4 },
  { month: "Jun", attacks: 85, blocked: 82, incidents: 3 },
  { month: "Jul", attacks: 93, blocked: 90, incidents: 3 },
  { month: "Aug", attacks: 88, blocked: 85, incidents: 3 },
  { month: "Sep", attacks: 102, blocked: 98, incidents: 4 },
  { month: "Oct", attacks: 115, blocked: 112, incidents: 3 },
  { month: "Nov", attacks: 128, blocked: 125, incidents: 3 },
  { month: "Dec", attacks: 142, blocked: 138, incidents: 4 },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111c44] border border-white/10 rounded-xl p-3 shadow-xl text-xs">
        <p className="font-semibold text-white mb-2">{label} 2025</p>
        <div className="space-y-1">
          <p className="text-[#ee5d50]">Attacks: {payload[0]?.value}</p>
          <p className="text-[#01b574]">Blocked: {payload[1]?.value}</p>
          <p className="text-[#ffb547]">Incidents: {payload[2]?.value}</p>
        </div>
      </div>
    );
  }
  return null;
};

export function ThreatTimeline() {
  return (
    <div className="rounded-2xl border border-white/6 bg-[#111c44] p-6">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-base font-bold text-white">Threat Landscape Timeline</h3>
        <span className="text-xs text-[#01b574] font-medium">+42% attacks from last year</span>
      </div>
      <p className="text-xs text-[#a3aed0] mb-5">Simulated ransomware attack trends and defense effectiveness</p>

      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={threatData} margin={{ left: -20, right: 0, top: 4, bottom: 0 }}>
            <defs>
              <linearGradient id="gradAttacks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ee5d50" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#ee5d50" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradBlocked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4318ff" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#0075ff" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#a3aed0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis tick={{ fill: "#a3aed0", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="attacks"
              stroke="#ee5d50"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#gradAttacks)"
            />
            <Area
              type="monotone"
              dataKey="blocked"
              stroke="#4318ff"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#gradBlocked)"
            />
            <Area
              type="monotone"
              dataKey="incidents"
              stroke="#ffb547"
              strokeWidth={1.5}
              strokeDasharray="5 5"
              fill="transparent"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6 mt-4">
        {[
          { color: "#ee5d50", label: "Attack Attempts" },
          { color: "#4318ff", label: "Blocked" },
          { color: "#ffb547", label: "Incidents", dashed: true },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="h-2 rounded-full"
              style={{
                width: item.dashed ? "16px" : "8px",
                background: item.color,
                borderRadius: "9999px",
              }}
            />
            <span className="text-xs text-[#a3aed0]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
