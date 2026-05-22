// Per-user admin view: profile, stats, credit history, payments.

import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineArrowLeft,
  HiOutlineLightningBolt,
  HiOutlineCreditCard,
} from "react-icons/hi";
import { toast } from "react-toastify";

import { adminUserAPI } from "../../api/adminUser.api";
import UserDetailView from "../../components/admin/UserDetailView";
import UserCreditHistoryTable from "../../components/admin/UserCreditHistoryTable";
import PaymentTable from "../../components/admin/PaymentTable";
import ManualCreditAdjustModal from "../../components/admin/ManualCreditAdjustModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Loader from "../../components/common/Loader";

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  // Fetch everything in parallel
  const fetchAll = async () => {
    setLoading(true);
    try {
      const [userRes, txRes, payRes] = await Promise.all([
        adminUserAPI.getById(id),
        adminUserAPI.getCreditHistory(id, { limit: 20 }),
        adminUserAPI.getPayments(id),
      ]);
      setUser(userRes.data.data.user);
      setStats(userRes.data.data.stats);
      setTransactions(txRes.data.data.transactions);
      setPayments(payRes.data.data.payments);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleToggleStatus = async () => {
    setBusy(true);
    try {
      await adminUserAPI.toggleStatus(user._id, !user.isActive);
      toast.success(`Account ${user.isActive ? "disabled" : "enabled"}.`);
      setUser({ ...user, isActive: !user.isActive });
    } catch {
      /* axios toast */
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  };

  if (loading) return <Loader fullScreen label="Loading user details..." />;
  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-[var(--color-text-muted)]">User not found.</p>
        <Link to="/admin/users" className="btn-ghost mt-4 inline-flex">
          Back to users
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/admin/users"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
      >
        <HiOutlineArrowLeft /> Back to users
      </Link>

      <UserDetailView
        user={user}
        stats={stats}
        onAdjustCredits={() => setAdjustOpen(true)}
        onToggleStatus={() => setConfirmOpen(true)}
        isLoading={busy}
      />

      {/* Credit history */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <HiOutlineLightningBolt className="text-[var(--color-cyan-glow)]" />
          Credit history
        </h2>
        <UserCreditHistoryTable transactions={transactions} />
      </motion.div>

      {/* Purchase history */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <HiOutlineCreditCard className="text-[var(--color-violet-glow)]" />
          Purchase history
        </h2>
        <PaymentTable payments={payments} />
      </motion.div>

      {/* Modals */}
      <ManualCreditAdjustModal
        isOpen={adjustOpen}
        onClose={() => setAdjustOpen(false)}
        user={user}
        onSuccess={fetchAll}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleToggleStatus}
        title={user.isActive ? "Disable account?" : "Enable account?"}
        message={
          user.isActive
            ? "This user will no longer be able to sign in or generate images."
            : "This user will regain access to their account immediately."
        }
        confirmLabel={user.isActive ? "Disable" : "Enable"}
        danger={user.isActive}
        isLoading={busy}
      />
    </div>
  );
};

export default UserDetailPage;
