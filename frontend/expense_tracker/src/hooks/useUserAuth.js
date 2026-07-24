import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

// drop this hook at the top of any dashboard page to guard it
// if the token is missing or expired, the user gets sent back to /login
export const useUserAuth = () => {
  const { user, updateUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    // user is already in context — nothing to do
    if (user) return;

    let isMounted = true;

    axiosInstance.get(API_PATHS.AUTH.GET_PROFILE)
      .then(({ data }) => {
        if (isMounted) updateUser(data);
      })
      .catch(() => {
        // token invalid or expired — clear state and kick back to login
        if (isMounted) {
          clearUser();
          navigate("/login");
        }
      });

    // avoid updating state on an unmounted component
    return () => { isMounted = false; };
  }, [updateUser, clearUser, navigate]);
};
