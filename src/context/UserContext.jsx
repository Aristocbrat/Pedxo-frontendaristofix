import { createContext, useContext, useEffect, useState } from "react";
import { logoutUser } from "../services/apiAuth";

const UserContext = createContext(null);

function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user data", error);
        localStorage.removeItem("user");
      }
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = async () => {
    try {
      await logoutUser();
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
      setUser(null);
      localStorage.removeItem("user");
    }
  };

  // Add country to the user object
  const updateCountry = (country) => {
    const updatedUser = { ...user, country };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  // Use consistent naming (either username or userName)
  const username = user?.userName || '';
  const email = user?.email || '';

  const country = user?.country || ''; // Retrieve the country

  return (
    <UserContext.Provider value={{ user, username, email, country, login, logout, updateCountry }}>
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("Context used outside Provider");
  return context;
}

export { useUser, UserProvider };