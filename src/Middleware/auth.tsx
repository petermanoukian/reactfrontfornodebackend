import { Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import type { RootState, AppDispatch } from "@store/index";
import { checkAuth } from "@store/authSlice";

export default function AuthMiddleware({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const token = useSelector((state: RootState) => state.auth.token);

  const [checking, setChecking] = useState(true);
  const [validSession, setValidSession] = useState(false);

  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setValidSession(false);
        setChecking(false);
        return;
      }

      try {
        const resultAction = await dispatch(checkAuth());

        if (checkAuth.fulfilled.match(resultAction)) {
          setValidSession(true);
        } else {
          setValidSession(false);
        }
      } finally {
        setChecking(false);
      }
    };

    verifySession();
  }, [token, dispatch]);

  if (checking) {
    return <div>Checking session...</div>;
  }

  if (!token || !validSession) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}