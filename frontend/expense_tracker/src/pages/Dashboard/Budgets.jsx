import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { LuPlus, LuTarget } from "react-icons/lu";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import Modal from "../../components/Modal";
import AddBudgetForm from "../../components/forms/AddBudgetForm";
import BudgetProgressCard from "../../components/cards/BudgetProgressCard";
import { notifyOverBudgets } from "../../utils/helper";

const Budgets = () => {
  useUserAuth();

  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  // StrictMode intentionally mounts effects twice in dev to catch
  // non-idempotent ones — this guard makes sure the initial fetch (and its
  // toast side effect) only actually runs once per real mount.
  const didInitialFetch = useRef(false);

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.BUDGETS.GET_ALL);
      const data = response.data || [];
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

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingBudget(null);
  };

  const handleSaveBudget = async (budget) => {
    try {
      await axiosInstance.post(API_PATHS.BUDGETS.ADD, budget);
      closeModal();
      toast.success(editingBudget ? "Budget updated" : "Budget set");
      fetchBudgets();
    } catch (error) {
      const message = error?.response?.data?.message || "Failed to save budget";
      toast.error(message);
    }
  };

  const handleDeleteBudget = async (id) => {
    if (!window.confirm("Remove this budget?")) return;

    try {
      await axiosInstance.delete(API_PATHS.BUDGETS.DELETE(id));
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
                onEdit={() => {
                  setEditingBudget(budget);
                  setIsModalOpen(true);
                }}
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
