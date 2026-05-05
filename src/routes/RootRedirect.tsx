// reactfront/src/routes/RootRedirect.tsx
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@store/index";

export default function RootRedirect() {
  const token = useSelector((state: RootState) => state.auth.token);
  return token
    ? <Navigate to="/dashboard" replace />
    : <Navigate to="/login" replace />;
}