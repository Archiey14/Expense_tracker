import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

/**
 * Logs in a user with email and password.
 * @param {string} email - The user's email address
 * @param {string} password - The user's password
 * @returns {Promise<Object>} Object containing { user, token }
 */
export const login = async (email, password) => {
  const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });
  return response.data;
};

/**
 * Registers a new user account.
 * @param {FormData} formData - Must include fullName, email, password,
 *   and optionally a profilePic file
 * @returns {Promise<Object>} Object containing { user, token }
 */
export const signup = async (formData) => {
  const response = await axiosInstance.post(API_PATHS.AUTH.SIGNUP, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

/**
 * Fetches the currently logged-in user's profile.
 * @returns {Promise<Object>} The user object (without password)
 */
export const getProfile = async () => {
  const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
  return response.data;
};

/**
 * Updates the logged-in user's profile.
 * @param {FormData} formData - Can include fullName, email, and optionally a profilePic file
 * @returns {Promise<Object>} The updated user object
 */
export const updateProfile = async (formData) => {
  const response = await axiosInstance.put(API_PATHS.AUTH.UPDATE_PROFILE, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};
