import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {user?.name}</p>

      <button onClick={() => {
        logout();
        navigate("/login");
      }}>
        Logout
      </button>
    </div>
  );
}
