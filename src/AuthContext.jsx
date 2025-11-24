import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authData, setAuthData] = useState(null);

  useEffect(() => {
    const stored = Cookies.get("authData");
    if (stored) {
      setAuthData(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (authData) {
      Cookies.set("authData", JSON.stringify(authData), {
        expires: 7,  
        secure: true,
        sameSite: "Strict"
      });
    } else {
      Cookies.remove("authData");
    }
  }, [authData]);

  return (
    <AuthContext.Provider value={{ authData, setAuthData }}>
      {children}
    </AuthContext.Provider>
  );
};
