import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import { LuPlus } from "react-icons/lu";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import Modal from "../../components/Modal";
import AddTransactionForm from "../../components/forms/AddTransactionForm";
import TransactionInfoCard from "../../components/cards/TransactionInfoCard";

const Expense = () => {
  useUserAuth();

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_ALL, {
        params: { type: "expense" },
      });
      setExpenses(response.data || []);
    } catch (error) {
      console.error("Failed to fetch expenses:", error);
      toast.error("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  const handleAddExpense = async (expense) => {
    try {
      await axiosInstance.post(API_PATHS.TRANSACTIONS.ADD, expense);
      closeModal();
      toast.success("Expense added");
      fetchExpenses();
    } catch (error) {
      const message = error?.response?.data?.message || "Failed to add expense";
      toast.error(message);
    }
  };

  const handleUpdateExpense = async (expense) => {
    try {
      await axiosInstance.put(API_PATHS.TRANSACTIONS.UPDATE(editingExpense._id), expense);
      closeModal();
      toast.success("Expense updated");
      fetchExpenses();
    } catch (error) {
      const message = error?.response?.data?.message || "Failed to update expense";
      toast.error(message);
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await axiosInstance.delete(API_PATHS.TRANSACTIONS.DELETE(id));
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

          {loading && (
            <p className="text-sm text-gray-400 mt-6">Loading...</p>
          )}

          {!loading && expenses.length === 0 && (
            <p className="text-sm text-gray-400 mt-6">
              No expenses yet. Click "Add Expense" to log your first one.
            </p>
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
                onEdit={() => {
                  setEditingExpense(item);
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
