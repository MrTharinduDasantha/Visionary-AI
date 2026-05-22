// Recharts area chart showing daily revenue over a selected window.

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { adminAPI } from "../../api/admin.api";
import { formatCurrency } from "../../utils/formatCurrency";
import Loader from "../common/Loader";

const RANGES = [
  { value: 7, label: "7d" },
  { value: 30, label: "30d" },
  { value: 90, label: "90d" },
];

const RevenueChart = () => {
  const [days, setDays] = useState(30);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    adminAPI
      .getRevenueChart(days)
      .then((res) => {
        if (!active) return;
        // Map _id → date so the X axis is human-readable
        const mapped = (res.data.data.data || []).map((d) => ({
          date: d._id,
          revenue: d.revenue,
          credits: d.credits,
          count: d.count,
        }));
        setData(mapped);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [days]);

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white">Revenue</h3>
          <p className="text-xs text-[var(--color-text-muted)]">
            Daily revenue over time
          </p>
        </div>

        <div className="flex bg-[var(--color-surface-1)] rounded-lg p-1">
          {RANGES.map((r) => (
            <button
              key={r.value}
              onClick={() => setDays(r.value)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                days === r.value
                  ? "bg-[var(--color-violet-glow)]/20 text-[var(--color-violet-glow)]"
                  : "text-[var(--color-text-muted)] hover:text-white"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart
            data={data}
            margin={{ top: 5, right: 5, bottom: 0, left: 0 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#ec4899" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2140" />
            <XAxis
              dataKey="date"
              stroke="#6b6285"
              tick={{ fill: "#a89fbc", fontSize: 11 }}
              tickFormatter={(v) => v?.slice(5)}
            />
            <YAxis
              stroke="#6b6285"
              tick={{ fill: "#a89fbc", fontSize: 11 }}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#a855f7"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

// Branded dark tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="glass-card rounded-lg px-3 py-2 text-xs">
      <p className="text-[var(--color-text-muted)] mb-1">{label}</p>
      <p className="text-white font-semibold">{formatCurrency(item.revenue)}</p>
      <p className="text-[var(--color-cyan-glow)]">
        {item.count} {item.count === 1 ? "purchase" : "purchases"}
      </p>
    </div>
  );
};

export default RevenueChart;
