import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthHeader from "./includes/Header";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@store/authSlice";
import type { RootState, AppDispatch } from "@store/index";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, successMessage } = useSelector((state: RootState) => state.auth);

  const [identifier, setIdentifier] = useState(""); // 👈 was email

  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false); // 👈
  const [showPassword, setShowPassword] = useState(false); // 👈


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(login({ identifier, password, rememberMe })); // 👈
    if (login.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <AuthHeader />
      <main className="flex flex-1 items-center justify-center">
        <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-sm"> {/* 👈 narrow card */}
          <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text" // 👈 was email
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Email or Username" // 👈
            className="border border-gray-300 rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />


            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="border border-gray-300 rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2 text-sm text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* 👈 Remember me */}
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-blue-600"
              />
              Remember me
            </label>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            {successMessage && <p className="text-green-500 text-sm text-center">{successMessage}</p>}
          </form>
        </div>
      </main>
    </div>
  );
}