import { useAuth } from "../context/AuthContext";

export function Main() {
  const {user, loading} = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }
  return <>
    <h1>Main Page</h1>
  <div>Hello{user ? `, ${user.name}` : ''}!</div></>;
}