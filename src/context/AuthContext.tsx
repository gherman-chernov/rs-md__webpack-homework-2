import { createContext, useContext } from "react";
import type { User } from "../api/auth";

export const AuthContext = createContext({
  user: null,
  loading: false,
  signIn: (userData: User) => { console.log(userData)},
  signOut: () => {},
} as {
  user: User | null;
  loading: boolean;
  signIn: (userData: User) => void;
  signOut: () => void;
});

export const useAuth = () => {
  const auth = useContext(AuthContext);
  return auth;
}




