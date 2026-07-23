export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    SIGNUP: "/api/auth/signup",
    GET_PROFILE: "/api/auth/profile",
    UPDATE_PROFILE: "/api/auth/profile",
  },
  TRANSACTIONS: {
    ADD: "/api/transactions",
    GET_ALL: "/api/transactions",
    UPDATE: (id) => `/api/transactions/${id}`,
    DELETE: (id) => `/api/transactions/${id}`,
    GET_DASHBOARD: "/api/transactions/dashboard",
    GET_CATEGORIES: (type) => `/api/transactions/categories?type=${type}`,
  },
  BUDGETS: {
    ADD: "/api/budgets",
    GET_ALL: "/api/budgets",
    DELETE: (id) => `/api/budgets/${id}`,
  },
};