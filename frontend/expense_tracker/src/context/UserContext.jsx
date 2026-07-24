import React, { createContext, useState, useEffect } from "react";
import { getProfile } from "../services/authService";

export const UserContext = createContext();

/**
 * Provides the logged-in user object (and loading state) to the whole app.
 * On mount, if a token is already in localStorage, it tries to restore the
 * session by fetching the profile; otherwise the user starts out logged out.
 * @param {Object} props.children - App tree that can consume UserContext
 */
const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until we know whether a session exists

  useEffect(() => {
    const token = localStorage.getItem("token");

    // no token = definitely not logged in, skip the fetch
    if (!token) {
      setLoading(false);
      return;
    }

    // try to restore the session from the token already in storage
    getProfile()
      .then((data) => setUser(data))
      .catch(() => setUser(null)) // token probably expired or invalid
      .finally(() => setLoading(false));
  }, []);

  return (
    <UserContext.Provider value={{
      user,
      loading,
      updateUser: (data) => setUser(data),   // used after profile edit
      clearUser: () => setUser(null),         // used on logout
    }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
