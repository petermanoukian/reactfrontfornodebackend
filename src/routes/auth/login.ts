//reactfront\src\routes\auth\login.ts

import type { RouteObject } from "react-router-dom";
import Login from "@views/auth/Login";

const loginRoute: RouteObject = {
  path: "/login",
  Component: Login,
};

export default loginRoute;