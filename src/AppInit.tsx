// reactfront/src/AppInit.tsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "@store/authSlice";
import type { RootState, AppDispatch } from "@store/index";

export default function AppInit({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const token = useSelector((state: RootState) => state.auth.token);

  useEffect(() => {
    if (token) {
      dispatch(fetchUser());
    }
  }, [dispatch, token]); // 👈

  return <>{children}</>;
}