import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import Modal from "../../components/Modal";
import AddTransactionForm from "../../components/forms/AddTransactionForm";
import TransactionInfoCard from "../../components/cards/TransactionInfoCard";
import TransactionFilters from "../../components/forms/TransactionFilters";
import { getTransactions, updateTransaction, deleteTransaction } from "../../services/transactionService";
import { exportToCSV } from "../../utils/helper";

// shows income AND expense together — neither page alone gives the full picture
const AllTransactions = () => {
  useUserAuth();

  const [transactions, setTransactions]       = useState([]);
  const [loading, setLoading]                 = useState(false);
  const [isModalOpen, setIsModalOpen]         = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [search, setSearch] = useState("");
  const [month, setMonth]   = useState("");
  const [year, setYear]     = useState("");

  /**
   * Fetches all transactions (income + expense) applying any active filters.
   */
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      // no type filter = backend returns both income and expense
      const data = await getTransactions({ month, year, search });
      setTransactions(data);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  // debounce so typing doesn't fire a request on every keystroke
  useEffect(() => {
    const timeout = setTimeout(() => fetchTransactions(), 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year, search]);

  /** Resets modal state */
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  /**
   * Saves edits to an existing transaction.
   * @param {Object} transaction - Updated transaction payload
   */
  const handleUpdateTransaction = async (transaction) => {
    try {
      await updateTransaction(editingTransaction._id, transaction);
      closeModal();
      toast.success("Transaction updated");
      fetchTransactions();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update transaction");
    }
  };

  /**
   * Deletes a transaction after user confirmation.
   * @param {string} id - The transaction's _id
   */
  const handleDeleteTransaction = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await deleteTransaction(id);
      toast.success("Transaction deleted");
      setTransactions((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      toast.error("Failed to delete transaction");
    }
  };

  return (
    <DashboardLayout activeMenu="">
      <div className="my-5 mx-auto">
        <div className="card">
          <div className="flex items-center justify-between">
            <h5 className="text-lg font-semibold">All Transactions</h5>
          </div>

          <TransactionFilters
            search={search}
            onSearchChange={setSearch}
            month={month}
            onMonthChange={setMonth}
            year={year}
            onYearChange={setYear}
            searchPlaceholder="Search by category or source"
            onExport={() => exportToCSV(transactions, "all-transactions.csv")}
          />

          {loading && <p className="text-sm text-gray-400 mt-6">Loading...</p>}

          {!loading && transactions.length === 0 && (
            <p className="text-sm text-gray-400 mt-6">No transactions match these filters.</p>
          )}

          <div className="mt-6">
            {transactions.map((item) => (
              <TransactionInfoCard
                key={item._id}
                title={item.type === "expense" ? item.category : item.source}
                icon={item.icon}
                date={moment(item.date).format("Do MMM YYYY")}
                amount={item.amount}
                type={item.type}
                onDelete={() => handleDeleteTransaction(item._id)}
                onEdit={() => { setEditingTransaction(item); setIsModalOpen(true); }}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title="Edit Transaction">
        {editingTransaction && (
          <AddTransactionForm
            type={editingTransaction.type}
            onAddTransaction={handleUpdateTransaction}
            initialValues={editingTransaction}
          />
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default AllTransactions;
