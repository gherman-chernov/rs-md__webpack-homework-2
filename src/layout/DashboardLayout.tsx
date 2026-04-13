import { Link, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./dashboard-layout.css";
import { useEffect } from "react";

export function DashboardLayout() {
  const auth = useAuth();

  useEffect(() => {
    return () => {
      auth.signOut();
    };
  }, []);
  
  return (
    <div className="dashboard">
      <nav>
        <ul>
          <li>
            <Link to="/">Main</Link>
          </li>
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          {auth.user ? (
            <>
              <li>
                <Link to="/settings">Settings</Link>
              </li>
              <li>
                <Link to="/profile">Profile</Link>
              </li>
              <li>
                <Link to="/Stats">Stats</Link>
              </li>
              <li>
                <Link to="/logout">Logout</Link>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}
        </ul>
      </nav>
      <section>
        <Outlet />
      </section>
    </div>
  );
}
