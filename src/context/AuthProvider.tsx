import { useState } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "../api/auth";
import useLocalStorage from "../hook/useLocalStorage";

export function AuthProvider ({ children }: { children: React.ReactNode }) {
  const [storedUser, { setItem: setStoredUser, removeItem: removeStoredUser}] = useLocalStorage("dashboardUser");
  const [user, setUser] = useState<User | null>(storedUser ? JSON.parse(storedUser) : null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const storedUser = localStorage.getItem("dashboardUser");
  //   if (storedUser) {
  //     setUser(() => JSON.parse(storedUser) as User);
  //   }
  //   setLoading(false);
  // }, []);

  const signIn = async (userData: User) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setUser(userData);
    setStoredUser(JSON.stringify(userData));
  };

  const signOut = async() => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setUser(null);
    removeStoredUser();
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};