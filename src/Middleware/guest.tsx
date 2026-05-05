// reactfront/src/Middleware/guest.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@store/index";

export default function GuestMiddleware({ children }: { children: React.ReactNode }) {
  const token = useSelector((state: RootState) => state.auth.token);

  if (token) {
    return <Navigate to="/dashboard" replace />; // 👈 already logged in, go away
  }

  return <>{children}</>;
}