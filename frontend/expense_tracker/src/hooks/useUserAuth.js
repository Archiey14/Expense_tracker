import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

export const useUserAuth = () => {
  const { user, updateUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) return;

    let isMounted = true;

    axiosInstance.get(API_PATHS.AUTH.GET_PROFILE)
      .then(({ data }) => { if (isMounted) updateUser(data); })
      .catch(() => {
        if (isMounted) { clearUser(); navigate("/login"); }
      });

    return () => { isMounted = false; };
  }, [updateUser, clearUser, navigate]);
};
