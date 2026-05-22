// View past Stripe purchases.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineReceiptTax } from "react-icons/hi";

import { paymentAPI } from "../../api/payment.api";
import PurchaseHistoryTable from "../../components/user/PurchaseHistoryTable";
import Loader from "../../components/common/Loader";

const PurchaseHistoryPage = () => {
  const [payments, setPayments] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    paymentAPI
      .history({ page, limit: 10 })
      .then((res) => {
        setPayments(res.data.data.payments);
        setPagination(res.data.data.pagination);
      })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-1.5">
            Purchase <span className="text-gradient">History</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            All your credit-pack purchases and receipts.
          </p>
        </div>
        <HiOutlineReceiptTax className="text-3xl text-[var(--color-violet-glow)] hidden sm:block" />
      </motion.div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <PurchaseHistoryTable payments={payments} />

          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pagination.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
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

export default PurchaseHistoryPage;
