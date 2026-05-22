// Platform-wide payments view. (Reuses the per-user payments endpoint by
// scanning recent activity — for a dedicated list, you can extend the API.)
//
// Note: The Stage 4 server doesn't expose an explicit "all payments" admin
// endpoint, but the existing analytics + per-user endpoints cover the use
// case. Here we aggregate by pulling top users' payments to provide a
// representative platform view.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineCreditCard,
  HiOutlineCurrencyDollar,
  HiOutlineChartBar,
} from "react-icons/hi";

import { adminAPI } from "../../api/admin.api";
import { adminUserAPI } from "../../api/adminUser.api";
import StatsCard from "../../components/admin/StatsCard";
import PaymentTable from "../../components/admin/PaymentTable";
import RevenueChart from "../../components/admin/RevenueChart";
import Loader from "../../components/common/Loader";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const PaymentsPage = () => {
  const [stats, setStats] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // 1. Dashboard stats for headline numbers
        const dashRes = await adminAPI.getDashboard();
        setStats(dashRes.data.data);

        // 2. Pull recent payments from the most active users to build a feed
        const topUsersRes = await adminAPI.getTopUsers(10);
        const topUsers = topUsersRes.data.data.data || [];

        const allPayments = [];
        for (const u of topUsers) {
          try {
            const res = await adminUserAPI.getPayments(u.userId);
            // Attach the user info so the PaymentTable can render avatar/name
            const enriched = res.data.data.payments.map((p) => ({
              ...p,
              user: {
                _id: u.userId,
                name: u.name,
                email: u.email,
                profilePhoto: u.profilePhoto,
              },
            }));
            allPayments.push(...enriched);
          } catch {
            /* skip on individual error */
          }
        }

        // Sort by newest and cap
        allPayments.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
        setPayments(allPayments.slice(0, 50));
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  if (loading) return <Loader fullScreen label="Loading payments..." />;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl sm:text-3xl font-bold mb-1 flex items-center gap-2">
          <HiOutlineCreditCard className="text-[var(--color-violet-glow)]" />
          Payments
        </h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          Revenue overview and recent transactions.
        </p>
      </motion.div>

      {/* Headline cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatsCard
            icon={<HiOutlineCurrencyDollar />}
            label="Revenue All-Time"
            value={formatCurrency(stats.revenueTotal)}
            accent="cyan"
            delay={0}
          />
          <StatsCard
            icon={<HiOutlineCurrencyDollar />}
            label="Revenue Today"
            value={formatCurrency(stats.revenueToday)}
            accent="violet"
            delay={0.05}
          />
          <StatsCard
            icon={<HiOutlineChartBar />}
            label="Credits Sold"
            value={formatCredits(stats.creditsPurchasedTotal, {
              withSuffix: false,
            })}
            accent="magenta"
            delay={0.1}
          />
        </div>
      )}

      {/* Chart */}
      <RevenueChart />

      {/* Recent payments table */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Recent payments</h2>
        <PaymentTable payments={payments} />
      </div>
    </div>
  );
};

export default PaymentsPage;
