import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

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
    fetch("http://localhost:8000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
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
