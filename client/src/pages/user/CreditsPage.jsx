// Balance overview + transactions ledger.

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  HiOutlineLightningBolt,
  HiOutlineArrowUp,
  HiOutlineArrowDown,
  HiOutlineShoppingCart,
} from "react-icons/hi";

import {
  fetchBalance,
  fetchTransactions,
} from "../../app/features/creditSlice";
import CreditTransactionRow from "../../components/user/CreditTransactionRow";
import Loader from "../../components/common/Loader";
import { formatCredits } from "../../utils/formatCredits";
import emptyTx from "../../assets/empty-transactions.png";

const CreditsPage = () => {
  const dispatch = useDispatch();
  const { balance, transactions, summary, pagination, isLoading } = useSelector(
    (s) => s.credit,
  );

  useEffect(() => {
    dispatch(fetchBalance());
    dispatch(fetchTransactions({ limit: 15 }));
  }, [dispatch]);

  const handlePageChange = (page) => {
    dispatch(fetchTransactions({ limit: 15, page }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl font-bold mb-2"
      >
        <span className="text-gradient">Credits</span>
      </motion.h1>
      <p className="text-[var(--color-text-muted)] mb-8">
        Manage your balance and review every credit movement.
      </p>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <BalanceCard
          icon={<HiOutlineLightningBolt />}
          label="Current Balance"
          value={formatCredits(balance, { withSuffix: false })}
          unit="credits"
          accent="cyan"
          cta={
            <Link
              to="/pricing"
              className="btn-primary !py-2 !px-4 !text-sm mt-3"
            >
              <HiOutlineShoppingCart /> Top up
            </Link>
          }
        />
        <BalanceCard
          icon={<HiOutlineArrowUp />}
          label="Total Earned"
          value={formatCredits(summary?.totalEarned ?? 0, {
            withSuffix: false,
          })}
          unit="credits"
          accent="success"
        />
        <BalanceCard
          icon={<HiOutlineArrowDown />}
          label="Total Spent"
          value={formatCredits(summary?.totalSpent ?? 0, { withSuffix: false })}
          unit="credits"
          accent="magenta"
        />
      </div>

      <h2 className="text-xl font-bold mb-4">Transactions</h2>

      {isLoading && transactions.length === 0 ? (
        <Loader />
      ) : transactions.length === 0 ? (
        <div className="text-center py-12">
          <img src={emptyTx} alt="" className="mx-auto w-32 mb-4 opacity-80" />
          <p className="text-[var(--color-text-muted)]">No transactions yet.</p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {transactions.map((t) => (
              <CreditTransactionRow key={t._id} transaction={t} />
            ))}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pagination.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className="w-9 h-9 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    background:
                      pagination.page === i + 1
                        ? "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))"
                        : "var(--color-surface-2)",
                    color:
                      pagination.page === i + 1
                        ? "white"
                        : "var(--color-text-muted)",
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

const BalanceCard = ({ icon, label, value, unit, accent, cta }) => {
  const colors = {
    cyan: "var(--color-cyan-glow)",
    success: "var(--color-success)",
    magenta: "var(--color-magenta-glow)",
  };
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="card p-5"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 text-xl"
        style={{
          background: `${colors[accent]}1F`,
          color: colors[accent],
        }}
      >
        {icon}
      </div>
      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
        {label}
      </p>
      <p className="text-2xl font-bold text-white tabular-nums">
        {value}
        <span className="ml-1 text-xs font-normal text-[var(--color-text-muted)]">
          {unit}
        </span>
      </p>
      {cta}
    </motion.div>
  );
};

export default CreditsPage;
