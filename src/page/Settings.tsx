import { useCallback, useRef } from "react";
import { useAuth } from "../context/AuthContext";

export function Settings() {
  const { user, signIn } = useAuth();
  const value = useRef(user?.name);
  const handleClick = useCallback(() => {
    if (user && value.current) signIn({ ...user, name: value.current });
  }, [signIn, user]);

  if (user === null) return (
    <section>
      <h1>Settings</h1>
      <p>Please log in to view this page.</p>
    </section>)

  return (
    <section>
      <h1>Settings</h1>
      <label>Name: </label><input type="text" onChange={(e) => (value.current = e.target.value)} />
      <button onClick={handleClick}>Save</button>
    </section>
  );
}
