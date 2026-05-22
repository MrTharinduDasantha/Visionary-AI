// Line chart of images generated per day.

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { adminAPI } from "../../api/admin.api";
import Loader from "../common/Loader";

const RANGES = [
  { value: 7, label: "7d" },
  { value: 30, label: "30d" },
  { value: 90, label: "90d" },
];

const GenerationsChart = () => {
  const [days, setDays] = useState(30);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    adminAPI
      .getGenerationsChart(days)
      .then((res) => {
        if (!active) return;
        const mapped = (res.data.data.data || []).map((d) => ({
          date: d._id,
          images: d.images,
        }));
        setData(mapped);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [days]);

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Image Generations
          </h3>
          <p className="text-xs text-[var(--color-text-muted)]">
            Images created per day
          </p>
        </div>

        <div className="flex bg-[var(--color-surface-1)] rounded-lg p-1">
          {RANGES.map((r) => (
            <button
              key={r.value}
              onClick={() => setDays(r.value)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                days === r.value
                  ? "bg-[var(--color-cyan-glow)]/20 text-[var(--color-cyan-glow)]"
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
          <LineChart
            data={data}
            margin={{ top: 5, right: 5, bottom: 0, left: 0 }}
          >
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
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(13,10,25,0.95)",
                border: "1px solid #2a2140",
                borderRadius: 8,
                color: "#fff",
                fontSize: 12,
              }}
              labelStyle={{ color: "#a89fbc" }}
            />
            <Line
              type="monotone"
              dataKey="images"
              stroke="#22d3ee"
              strokeWidth={2.5}
              dot={{ fill: "#22d3ee", r: 3 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default GenerationsChart;
