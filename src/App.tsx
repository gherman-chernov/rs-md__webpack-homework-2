import "./App.css";

import { Link, Outlet } from "react-router";
import { useAuth } from "./context/AuthContext";

function App() {
  const auth = useAuth()
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/main">Main</Link></li>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li>{auth.user ?  <Link to="/profile">Profile</Link> : <Link to="/login">Login</Link>}</li>
        </ul>
      </nav>
      <section>
        <Outlet />
      </section>
    </div>
  );
}

export default App;
