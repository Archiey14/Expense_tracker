import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { getProfile } from "../services/authService";

/**
 * Route guard hook — drop it at the top of any dashboard page.
 * If the user isn't already in context, it fetches the profile using the
 * stored token; if the token is missing or expired, the user is redirected
 * back to /login.
 */
export const useUserAuth = () => {
  const { user, updateUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    // user is already in context — nothing to do
    if (user) return;

    let isMounted = true;

    getProfile()
      .then((data) => {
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
