import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import { LuPlus } from "react-icons/lu";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import Modal from "../../components/Modal";
import AddTransactionForm from "../../components/forms/AddTransactionForm";
import TransactionInfoCard from "../../components/cards/TransactionInfoCard";
import TransactionFilters from "../../components/forms/TransactionFilters";
import { getTransactions, addTransaction, updateTransaction, deleteTransaction } from "../../services/transactionService";
import { exportToCSV } from "../../utils/helper";

const Expense = () => {
  useUserAuth();

  const [expenses, setExpenses]           = useState([]);
  const [loading, setLoading]             = useState(false);
  const [isModalOpen, setIsModalOpen]     = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const [search, setSearch] = useState("");
  const [month, setMonth]   = useState("");
  const [year, setYear]     = useState("");

  /**
   * Fetches expense transactions from the service, applying any active filters.
   */
  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const data = await getTransactions({ type: "expense", month, year, search });
      setExpenses(data);
    } catch (error) {
      console.error("Failed to fetch expenses:", error);
      toast.error("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  // debounce so we don't fire a request on every keystroke
  useEffect(() => {
    const timeout = setTimeout(() => fetchExpenses(), 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year, search]);

  /** Resets modal state */
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  /**
   * Adds a new expense entry and refreshes the list.
   * @param {Object} expense - Expense payload from AddTransactionForm
   */
  const handleAddExpense = async (expense) => {
    try {
      await addTransaction(expense);
      closeModal();
      toast.success("Expense added");
      fetchExpenses();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add expense");
    }
  };

  /**
   * Saves edits to an existing expense entry.
   * @param {Object} expense - Updated expense payload
   */
  const handleUpdateExpense = async (expense) => {
    try {
      await updateTransaction(editingExpense._id, expense);
      closeModal();
      toast.success("Expense updated");
      fetchExpenses();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update expense");
    }
  };

  /**
   * Deletes an expense entry after user confirmation.
   * @param {string} id - The expense transaction's _id
   */
  const handleDeleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await deleteTransaction(id);
      toast.success("Expense deleted");
      setExpenses((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      toast.error("Failed to delete expense");
    }
  };

  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className="card">
          <div className="flex items-center justify-between">
            <h5 className="text-lg font-medium">All Expenses</h5>
            <button className="card-btn" onClick={() => setIsModalOpen(true)}>
              <LuPlus className="text-base" /> Add Expense
            </button>
          </div>

          <TransactionFilters
            search={search}
            onSearchChange={setSearch}
            month={month}
            onMonthChange={setMonth}
            year={year}
            onYearChange={setYear}
            searchPlaceholder="Search by category"
            onExport={() => exportToCSV(expenses, "expenses.csv")}
          />

          {loading && <p className="text-sm text-gray-400 mt-6">Loading...</p>}

          {!loading && expenses.length === 0 && (
            <p className="text-sm text-gray-400 mt-6">No expenses match these filters.</p>
          )}

          <div className="mt-6">
            {expenses.map((item) => (
              <TransactionInfoCard
                key={item._id}
                title={item.category}
                icon={item.icon}
                date={moment(item.date).format("Do MMM YYYY")}
                amount={item.amount}
                type="expense"
                onDelete={() => handleDeleteExpense(item._id)}
                onEdit={() => { setEditingExpense(item); setIsModalOpen(true); }}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingExpense ? "Edit Expense" : "Add Expense"}
      >
        <AddTransactionForm
          type="expense"
          onAddTransaction={editingExpense ? handleUpdateExpense : handleAddExpense}
          initialValues={editingExpense}
        />
      </Modal>
    </DashboardLayout>
  );
};

export default Expense;
