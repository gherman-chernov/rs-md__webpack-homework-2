import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export function Login() {
  const auth = useAuth()
  const navigate = useNavigate();
  const submitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('submit');
    auth.signIn({
      id: 1,
      name: 'John Doe',
      email: 'john@doe.com',
      role: 'admin',
    });
    navigate('/');
  } ;
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={submitHandler}>
        <button type="submit" disabled={auth.loading}>Login</button>
        {auth.loading && <p>Signin in...</p>}
      </form>
    </div>
  );
}