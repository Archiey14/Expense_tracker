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

const Income = () => {
  useUserAuth();

  const [incomes, setIncomes]           = useState([]);
  const [loading, setLoading]           = useState(false);
  const [isModalOpen, setIsModalOpen]   = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);

  const [search, setSearch] = useState("");
  const [month, setMonth]   = useState("");
  const [year, setYear]     = useState("");

  /**
   * Fetches income transactions from the service, applying any active filters.
   */
  const fetchIncomes = async () => {
    setLoading(true);
    try {
      const data = await getTransactions({ type: "income", month, year, search });
      setIncomes(data);
    } catch (error) {
      console.error("Failed to fetch incomes:", error);
      toast.error("Failed to load income");
    } finally {
      setLoading(false);
    }
  };

  // debounce filter changes so we don't fire a request on every keystroke
  useEffect(() => {
    const timeout = setTimeout(() => fetchIncomes(), 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year, search]);

  /** Resets modal state */
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingIncome(null);
  };

  /**
   * Adds a new income entry and refreshes the list.
   * @param {Object} income - Income payload from AddTransactionForm
   */
  const handleAddIncome = async (income) => {
    try {
      await addTransaction(income);
      closeModal();
      toast.success("Income added");
      fetchIncomes();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add income");
    }
  };

  /**
   * Saves edits to an existing income entry.
   * @param {Object} income - Updated income payload
   */
  const handleUpdateIncome = async (income) => {
    try {
      await updateTransaction(editingIncome._id, income);
      closeModal();
      toast.success("Income updated");
      fetchIncomes();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update income");
    }
  };

  /**
   * Deletes an income entry after user confirmation.
   * @param {string} id - The income transaction's _id
   */
  const handleDeleteIncome = async (id) => {
    if (!window.confirm("Delete this income entry?")) return;
    try {
      await deleteTransaction(id);
      toast.success("Income deleted");
      setIncomes((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      toast.error("Failed to delete income");
    }
  };

  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto">
        <div className="card">
          <div className="flex items-center justify-between">
            <h5 className="text-lg font-medium">All Income</h5>
            <button className="card-btn" onClick={() => setIsModalOpen(true)}>
              <LuPlus className="text-base" /> Add Income
            </button>
          </div>

          <TransactionFilters
            search={search}
            onSearchChange={setSearch}
            month={month}
            onMonthChange={setMonth}
            year={year}
            onYearChange={setYear}
            searchPlaceholder="Search by source"
            onExport={() => exportToCSV(incomes, "income.csv")}
          />

          {loading && <p className="text-sm text-gray-400 mt-6">Loading...</p>}

          {!loading && incomes.length === 0 && (
            <p className="text-sm text-gray-400 mt-6">No income matches these filters.</p>
          )}

          <div className="mt-6">
            {incomes.map((item) => (
              <TransactionInfoCard
                key={item._id}
                title={item.source}
                icon={item.icon}
                date={moment(item.date).format("Do MMM YYYY")}
                amount={item.amount}
                type="income"
                onDelete={() => handleDeleteIncome(item._id)}
                onEdit={() => { setEditingIncome(item); setIsModalOpen(true); }}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingIncome ? "Edit Income" : "Add Income"}
      >
        <AddTransactionForm
          type="income"
          onAddTransaction={editingIncome ? handleUpdateIncome : handleAddIncome}
          initialValues={editingIncome}
        />
      </Modal>
    </DashboardLayout>
  );
};

export default Income;
