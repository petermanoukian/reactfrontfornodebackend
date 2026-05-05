// reactfront/src/routes/index.ts
// reactfront/src/routes/index.ts
import type { RouteObject } from "react-router-dom";
import authRoute from "./auth/auth";
import adminRoute from "./admin/admin";
import RootRedirect from "./RootRedirect"; // 👈

const routes: RouteObject[] = [
  { path: "/", Component: RootRedirect }, // 👈
  authRoute,
  adminRoute,
];

export default routes;