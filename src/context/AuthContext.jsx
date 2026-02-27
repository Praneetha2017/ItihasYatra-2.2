import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("loggedUser");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("loggedUser", JSON.stringify(user));
  }, [user]);

  const login = (email, password) => {
    // ADMIN
    if (email === "admin@ithihasyatra.com" && password === "admin123") {
      const adminData = {
        role: "admin",
        name: "Admin",
        email: "admin@ithihasyatra.com",
        phone: "9999999999"
      };
      setUser(adminData);
      navigate("/admin");
      return;
    }

    // USER LOGIN
    if (email && password) {
      const userData = {
        role: "user",
        name: email.split("@")[0],
        email,
        phone: "Not Provided"
      };

      setUser(userData);
      navigate("/user");
      return;
    }

    alert("Invalid credentials");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("loggedUser");
    navigate("/auth");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);