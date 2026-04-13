import { useAuth } from "../context/AuthContext";

export function Logout() {
  const auth = useAuth();
  
  return <div>
    <button onClick={() => auth.signOut()}>Logout</button>
  </div>;
}