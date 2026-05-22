// Platform overview — KPI cards + 4 charts.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineUsers,
  HiOutlineLightningBolt,
  HiOutlineCurrencyDollar,
  HiOutlinePhotograph,
  HiOutlineSparkles,
  HiOutlineUserAdd,
} from "react-icons/hi";

import { adminAPI } from "../../api/admin.api";
import StatsCard from "../../components/admin/StatsCard";
import RevenueChart from "../../components/admin/RevenueChart";
import GenerationsChart from "../../components/admin/GenerationsChart";
import TopUsersChart from "../../components/admin/TopUsersChart";
import DauChart from "../../components/admin/DauChart";
import Loader from "../../components/common/Loader";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI
      .getDashboard()
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen label="Loading dashboard..." />;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Dashboard</h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          A live look at your platform's health.
        </p>
      </motion.div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          icon={<HiOutlineUsers />}
          label="Daily Active Users"
          value={stats.dau?.toLocaleString() || "0"}
          accent="violet"
          delay={0}
        />
        <StatsCard
          icon={<HiOutlineCurrencyDollar />}
          label="Revenue Today"
          value={formatCurrency(stats.revenueToday)}
          accent="cyan"
          delay={0.05}
        />
        <StatsCard
          icon={<HiOutlinePhotograph />}
          label="Images Today"
          value={stats.imagesToday?.toLocaleString() || "0"}
          accent="magenta"
          delay={0.1}
        />
        <StatsCard
          icon={<HiOutlineLightningBolt />}
          label="Credits Sold"
          value={formatCredits(stats.creditsPurchasedTotal, {
            withSuffix: false,
          })}
          accent="violet"
          delay={0.15}
        />
      </div>

      {/* Secondary KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          icon={<HiOutlineUsers />}
          label="Total Users"
          value={stats.totalUsers?.toLocaleString() || "0"}
          accent="cyan"
        />
        <StatsCard
          icon={<HiOutlineUserAdd />}
          label="New Today"
          value={stats.newUsersToday?.toLocaleString() || "0"}
          accent="magenta"
        />
        <StatsCard
          icon={<HiOutlineSparkles />}
          label="Total Generations"
          value={stats.totalGenerations?.toLocaleString() || "0"}
          accent="violet"
        />
        <StatsCard
          icon={<HiOutlineCurrencyDollar />}
          label="Revenue All-Time"
          value={formatCurrency(stats.revenueTotal)}
          accent="cyan"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart />
        <GenerationsChart />
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DauChart days={14} />
        <TopUsersChart />
      </div>
    </div>
  );
};

export default DashboardPage;
