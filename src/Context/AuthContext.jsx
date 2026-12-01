import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  //Login function
  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  //Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  //The !! converts a value into a boolean.
  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


//Custom hook to use the AuthContext
export function useAuth(){
    return useContext(AuthContext);
}