import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

/**
 * Fetches all transactions for the logged-in user with optional filters.
 * @param {Object} filters - Optional filter params
 * @param {string} [filters.type] - "income" or "expense"
 * @param {number} [filters.month] - Month number 1-12
 * @param {number} [filters.year] - Full year e.g. 2026
 * @param {string} [filters.search] - Search string matched against category/source
 * @returns {Promise<Array>} Array of transaction objects
 */
export const getTransactions = async (filters = {}) => {
  const { type, month, year, search } = filters;
  const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_ALL, {
    params: {
      ...(type   && { type }),
      ...(month  && { month }),
      ...(year   && { year }),
      ...(search && search.trim() && { search: search.trim() }),
    },
  });
  return response.data || [];
};

/**
 * Adds a new income or expense transaction.
 * @param {Object} transaction - The transaction payload
 * @param {string} transaction.type - "income" or "expense"
 * @param {number} transaction.amount - Amount in rupees
 * @param {string} transaction.date - ISO date string
 * @param {string} [transaction.category] - Required when type is "expense"
 * @param {string} [transaction.source] - Required when type is "income"
 * @param {string} [transaction.icon] - Optional emoji icon
 * @returns {Promise<Object>} The created transaction object
 */
export const addTransaction = async (transaction) => {
  const response = await axiosInstance.post(API_PATHS.TRANSACTIONS.ADD, transaction);
  return response.data;
};

/**
 * Updates an existing transaction by id.
 * @param {string} id - The transaction's _id
 * @param {Object} updates - Fields to update (same shape as addTransaction payload)
 * @returns {Promise<Object>} The updated transaction object
 */
export const updateTransaction = async (id, updates) => {
  const response = await axiosInstance.put(API_PATHS.TRANSACTIONS.UPDATE(id), updates);
  return response.data;
};

/**
 * Deletes a transaction by id.
 * @param {string} id - The transaction's _id
 * @returns {Promise<Object>} Confirmation message from the server
 */
export const deleteTransaction = async (id) => {
  const response = await axiosInstance.delete(API_PATHS.TRANSACTIONS.DELETE(id));
  return response.data;
};

/**
 * Fetches the dashboard summary: totals, recent transactions, and monthly chart data.
 * @returns {Promise<Object>} Object with totalBalance, totalIncome, totalExpense,
 *   recentTransactions, and monthlyData
 */
export const getDashboardData = async () => {
  const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_DASHBOARD);
  return response.data;
};

/**
 * Fetches the distinct categories or sources the user has used before,
 * used to populate the tag suggestions in the transaction form.
 * @param {string} type - "income" or "expense"
 * @returns {Promise<Array>} Array of { name, icon } objects
 */
export const getCategories = async (type) => {
  const response = await axiosInstance.get(API_PATHS.TRANSACTIONS.GET_CATEGORIES(type));
  return response.data || [];
};
