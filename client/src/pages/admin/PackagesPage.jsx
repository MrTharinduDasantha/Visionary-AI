// Credit packages CRUD — list, create, edit, delete.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineGift, HiOutlinePlus } from "react-icons/hi";
import { toast } from "react-toastify";

import { pricingAPI } from "../../api/pricing.api";
import PackageTable from "../../components/admin/PackageTable";
import PackageForm from "../../components/admin/PackageForm";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Loader from "../../components/common/Loader";

const PackagesPage = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit/create modal
  const [editing, setEditing] = useState(null); // pack object | null
  const [formOpen, setFormOpen] = useState(false);

  // Delete confirm
  const [deleting, setDeleting] = useState(null); // pack object | null
  const [deletingBusy, setDeletingBusy] = useState(false);

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const res = await pricingAPI.listPackages();
      setPackages(res.data.data.packages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleEdit = (pack) => {
    setEditing(pack);
    setFormOpen(true);
  };

  const handleCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleSaved = () => {
    setFormOpen(false);
    setEditing(null);
    fetchPackages();
  };

  const handleConfirmDelete = async () => {
    if (!deleting) return;
    setDeletingBusy(true);
    try {
      await pricingAPI.deletePackage(deleting._id);
      toast.success("Package deleted.");
      fetchPackages();
    } catch {
      /* axios toast */
    } finally {
      setDeletingBusy(false);
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1 flex items-center gap-2">
            <HiOutlineGift className="text-[var(--color-violet-glow)]" />
            Credit Packages
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Define what users can purchase. Changes take effect immediately.
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="btn-primary !py-2 !px-4 !text-sm"
        >
          <HiOutlinePlus /> New Package
        </button>
      </motion.div>

      {loading ? (
        <Loader />
      ) : (
        <PackageTable
          packages={packages}
          onEdit={handleEdit}
          onDelete={(pack) => setDeleting(pack)}
        />
      )}

      {/* Create / Edit modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit Package" : "Create Package"}
        size="lg"
      >
        <PackageForm
          initial={editing}
          onSaved={handleSaved}
          onCancel={() => setFormOpen(false)}
        />
      </Modal>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleConfirmDelete}
        title="Delete package?"
        message={
          deleting
            ? `Are you sure you want to delete "${deleting.name}"? Users will no longer see this package.`
            : ""
        }
        confirmLabel="Delete"
        danger
        isLoading={deletingBusy}
      />
    </div>
  );
};

export default PackagesPage;
