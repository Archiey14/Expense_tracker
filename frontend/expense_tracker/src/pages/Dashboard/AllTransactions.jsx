import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import Modal from "../../components/Modal";
import AddTransactionForm from "../../components/forms/AddTransactionForm";
import TransactionInfoCard from "../../components/cards/TransactionInfoCard";
import TransactionFilters from "../../components/forms/TransactionFilters";

import { exportToCSV } from "../../utils/helper";

// Shows every transaction — income AND expense together, newest first —
// since neither the Income nor Expense page on its own represents the
// "Recent Transactions" list or the "All Transactions" chart on the
// dashboard, both of which mix both types.
const AllTransactions = () => {
  useUserAuth();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      // No `type` param -> backend returns both income and expense
      const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_ALL, {
        params: {
          ...(month && { month }),
          ...(year && { year }),
          ...(search.trim() && { search: search.trim() }),
        },
      });
      setTransactions(response.data || []);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce so typing in the search box doesn't fire a request per keystroke;
    // month/year changes ride the same short delay for simplicity.
    const timeout = setTimeout(() => {
      fetchTransactions();
    }, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year, search]);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleUpdateTransaction = async (transaction) => {
    try {
      await axiosInstance.put(
        API_PATHS.TRANSACTIONS.UPDATE(editingTransaction._id),
        transaction
      );
      closeModal();
      toast.success("Transaction updated");
      fetchTransactions();
    } catch (error) {
      const message = error?.response?.data?.message || "Failed to update transaction";
      toast.error(message);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;

    try {
      await axiosInstance.delete(API_PATHS.TRANSACTIONS.DELETE(id));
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
            <p className="text-sm text-gray-400 mt-6">
              No transactions match these filters.
            </p>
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
                onEdit={() => {
                  setEditingTransaction(item);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Edit Transaction"
      >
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
