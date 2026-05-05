// reactfront/src/routes/auth/auth.tsx
import type { RouteObject } from "react-router-dom";
import AuthLayout from "@views/layout/AuthLayout";
import GuestMiddleware from "@Middleware/guest";
import loginRoute from "./login";

const authRoute: RouteObject = {
  element: (
    <GuestMiddleware>
      <AuthLayout />
    </GuestMiddleware>
  ),
  children: [loginRoute],
};

export default authRoute;