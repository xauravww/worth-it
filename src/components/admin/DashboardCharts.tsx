"use client";

import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

interface DashboardChartsProps {
  dailyQueries: { date: string; count: number }[];
}

export default function DashboardCharts({ dailyQueries }: DashboardChartsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 border-2 border-brand-black shadow-brutal">
        <h3 className="text-lg font-black uppercase tracking-tight text-brand-black mb-4">
          Query Volume (Last 7 Days)
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyQueries}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
              <XAxis
                dataKey="date"
                axisLine={{ stroke: "#0a0a0a", strokeWidth: 2 }}
                tickLine={false}
                tick={{ fill: "#0a0a0a", fontSize: 11, fontFamily: "monospace" }}
                tickFormatter={(val) => {
                  const d = new Date(val);
                  return isNaN(d.getTime())
                    ? String(val)
                    : d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
                }}
                dy={10}
              />
              <YAxis
                axisLine={{ stroke: "#0a0a0a", strokeWidth: 2 }}
                tickLine={false}
                tick={{ fill: "#0a0a0a", fontSize: 11, fontFamily: "monospace" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#D2F800",
                  borderRadius: "0px",
                  border: "2px solid #0a0a0a",
                  boxShadow: "4px 4px 0px 0px #0a0a0a",
                  fontFamily: "monospace",
                  fontWeight: "bold",
                  color: "#0a0a0a",
                }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#0a0a0a"
                strokeWidth={3}
                fillOpacity={0.65}
                fill="#D2F800"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 border-2 border-brand-black shadow-brutal">
        <h3 className="text-lg font-black uppercase tracking-tight text-brand-black mb-4">
          System Performance
        </h3>
        <div className="h-[300px] w-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl font-black tracking-tighter text-brand-black mb-2">
              99.9%
            </div>
            <p className="font-mono text-xs uppercase font-bold tracking-widest text-gray-500">
              System Uptime
            </p>
            <div className="mt-6 flex gap-1.5 justify-center">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-8 bg-brand-lime border border-brand-black"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
