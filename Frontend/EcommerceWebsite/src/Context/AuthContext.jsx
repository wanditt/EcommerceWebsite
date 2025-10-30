import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import getAuth from "../../utils/auth";

// ✅ Named export
export const AuthContext = React.createContext();

// ✅ Custom hook — easy access to auth context
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isLogged, setIsLogged] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchAuthData = async () => {
      try {
        const response = await getAuth();

        if (response && response.user_token) {
          setUser(response);
          setIsLogged(true);
          setIsAdmin(response.role === 4);
        } else {
          setUser(null);
          setIsLogged(false);
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("Error fetching authentication data:", error);
        setUser(null);
        setIsLogged(false);
        setIsAdmin(false);
      }
    };

    fetchAuthData();
  }, []);

  const value = { isLogged, isAdmin, user, setUser, setIsLogged, setIsAdmin };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};