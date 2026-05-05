import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutThunk } from "@store/authSlice";
import type { AppDispatch, RootState } from "@store/index";

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user); // 👈

  const handleLogout = async () => {
    const result = await dispatch(logoutThunk());
    if (logoutThunk.fulfilled.match(result)) {
      navigate("/login");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      {/* 👈 user info */}
      <div className="bg-gray-100 rounded p-4 mb-4 text-sm">
        <p><strong>Full Name:</strong> {user?.fullname ?? "N/A"}</p>
        <p><strong>ID:</strong> {user?.id ?? "N/A"}</p>
        <p><strong>Username:</strong> {user?.username ?? "N/A"}</p>
      </div>

      <p>Admin dashboard skeleton.</p>
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 mt-4"
      >
        Logout
      </button>
    </div>
  );
}
