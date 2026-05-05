// reactfront/src/routes/admin/admin.tsx
import type { RouteObject } from "react-router-dom";
import AdminLayout from "@views/layout/AdminLayout";
import Dashboard from "@views/admin/Dashboard";
import AuthMiddleware from "@Middleware/auth";
import catRoute from "./cat";
import subcatRoute from "./subcat";
import prodRoute from "./prod";


const adminRoute: RouteObject = {
  element: (
    <AuthMiddleware>
      <AdminLayout />
    </AuthMiddleware>
  ),
  children: [
    {
      path: "/dashboard",
      Component: Dashboard,
    },
        catRoute,
        subcatRoute,
        prodRoute,

  ],
};

export default adminRoute;