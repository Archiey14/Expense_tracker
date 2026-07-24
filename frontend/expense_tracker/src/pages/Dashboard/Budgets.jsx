import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { LuPlus, LuTarget } from "react-icons/lu";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import Modal from "../../components/Modal";
import AddBudgetForm from "../../components/forms/AddBudgetForm";
import BudgetProgressCard from "../../components/cards/BudgetProgressCard";
import { getBudgets, saveBudget, deleteBudget } from "../../services/budgetService";
import { notifyOverBudgets } from "../../utils/helper";

const Budgets = () => {
  useUserAuth();

  const [budgets, setBudgets]         = useState([]);
  const [loading, setLoading]         = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  // StrictMode double-invokes effects in dev — guard ensures the initial
  // fetch (and its toast side-effect) only runs once per real mount
  const didInitialFetch = useRef(false);

  /**
   * Loads all budgets and fires over-budget toasts for any that are exceeded.
   */
  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const data = await getBudgets();
      setBudgets(data);
      notifyOverBudgets(data, toast);
    } catch (error) {
      console.error("Failed to fetch budgets:", error);
      toast.error("Failed to load budgets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (didInitialFetch.current) return;
    didInitialFetch.current = true;
    fetchBudgets();
  }, []);

  /** Resets modal state */
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingBudget(null);
  };

  /**
   * Creates or updates a budget then refreshes the list.
   * @param {Object} budget - Budget payload from AddBudgetForm
   */
  const handleSaveBudget = async (budget) => {
    try {
      await saveBudget(budget);
      closeModal();
      toast.success(editingBudget ? "Budget updated" : "Budget set");
      fetchBudgets();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save budget");
    }
  };

  /**
   * Deletes a budget after user confirmation.
   * @param {string} id - The budget's _id
   */
  const handleDeleteBudget = async (id) => {
    if (!window.confirm("Remove this budget?")) return;
    try {
      await deleteBudget(id);
      toast.success("Budget removed");
      setBudgets((prev) => prev.filter((b) => b._id !== id));
    } catch (error) {
      toast.error("Failed to delete budget");
    }
  };

  const overBudgetCount = budgets.filter((b) => b.status === "over").length;

  return (
    <DashboardLayout activeMenu="Budgets">
      <div className="my-5 mx-auto">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <h5 className="text-lg font-medium">Monthly Budgets</h5>
              {overBudgetCount > 0 && (
                <p className="text-xs text-red-500 mt-1">
                  {overBudgetCount} {overBudgetCount === 1 ? "category is" : "categories are"} over budget this month
                </p>
              )}
            </div>
            <button className="card-btn" onClick={() => setIsModalOpen(true)}>
              <LuPlus className="text-base" /> Set Budget
            </button>
          </div>

          {loading && <p className="text-sm text-gray-400 mt-6">Loading...</p>}

          {!loading && budgets.length === 0 && (
            <div className="flex flex-col items-center text-center py-10">
              <LuTarget className="text-gray-300" size={36} />
              <p className="text-sm text-gray-400 mt-3">
                No budgets yet. Set one to start tracking category spending.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            {budgets.map((budget) => (
              <BudgetProgressCard
                key={budget._id}
                budget={budget}
                onEdit={() => { setEditingBudget(budget); setIsModalOpen(true); }}
                onDelete={() => handleDeleteBudget(budget._id)}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingBudget ? "Edit Budget" : "Set Budget"}
      >
        <AddBudgetForm onSave={handleSaveBudget} initialValues={editingBudget} />
      </Modal>
    </DashboardLayout>
  );
};

export default Budgets;
