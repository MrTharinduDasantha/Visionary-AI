// Horizontal bar chart of the most active users by image count.

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

import { adminAPI } from "../../api/admin.api";
import Loader from "../common/Loader";

const COLORS = ["#a855f7", "#ec4899", "#22d3ee", "#7c3aed", "#be185d"];

const TopUsersChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminAPI
      .getTopUsers(5)
      .then((res) => {
        if (!active) return;
        const mapped = (res.data.data.data || []).map((u) => ({
          name: u.name?.length > 12 ? `${u.name.slice(0, 12)}…` : u.name,
          fullName: u.name,
          email: u.email,
          images: u.imageCount,
        }));
        setData(mapped);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-white">Top Creators</h3>
        <p className="text-xs text-[var(--color-text-muted)]">
          Most active users by image count
        </p>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader />
        </div>
      ) : data.length === 0 ? (
        <p className="text-center py-12 text-[var(--color-text-muted)] text-sm">
          No data yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 10, bottom: 0, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#2a2140"
              horizontal={false}
            />
            <XAxis
              type="number"
              stroke="#6b6285"
              tick={{ fill: "#a89fbc", fontSize: 11 }}
              allowDecimals={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#6b6285"
              tick={{ fill: "#a89fbc", fontSize: 11 }}
              width={90}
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
              formatter={(value, _name, props) => [
                value,
                `${props.payload.fullName} · ${props.payload.images} images`,
              ]}
            />
            <Bar dataKey="images" radius={[0, 6, 6, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default TopUsersChart;
