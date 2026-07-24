import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

/**
 * Fetches all budgets for the logged-in user, each enriched with
 * live spending data (spent, remaining, percentUsed, status).
 * @returns {Promise<Array>} Array of budget objects sorted by usage (highest first)
 */
export const getBudgets = async () => {
  const response = await axiosInstance.get(API_PATHS.BUDGETS.GET_ALL);
  return response.data || [];
};

/**
 * Creates a new budget or updates an existing one.
 * If an id is provided the matching record is updated; otherwise the backend
 * upserts by category name.
 * @param {Object} budget - The budget payload
 * @param {string} budget.category - Category name e.g. "Groceries"
 * @param {number} budget.limit - Monthly spending limit in rupees
 * @param {string} [budget.icon] - Optional emoji icon
 * @param {string} [budget.id] - Existing budget id (pass when editing)
 * @returns {Promise<Object>} The created or updated budget object
 */
export const saveBudget = async (budget) => {
  const response = await axiosInstance.post(API_PATHS.BUDGETS.ADD, budget);
  return response.data;
};

/**
 * Deletes a budget by id.
 * @param {string} id - The budget's _id
 * @returns {Promise<Object>} Confirmation message from the server
 */
export const deleteBudget = async (id) => {
  const response = await axiosInstance.delete(API_PATHS.BUDGETS.DELETE(id));
  return response.data;
};
