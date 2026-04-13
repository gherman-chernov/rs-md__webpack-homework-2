import { useAuth } from "../context/AuthContext";

export function Profile() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }
  if (user == null) {
    return <div>No user found</div>;
  }
  return (
    <section>
      <fieldset>
        <legend>Profile</legend>
        <div>
          <label>Name: </label>
          {user.name}
        </div>
        <div>
          <label>Email: </label>
          {user.email}
        </div>
      </fieldset>
    </section>
  );
}
