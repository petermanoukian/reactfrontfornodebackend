//reactfront\src\resource\views\layout\AdminLayout.tsx
import { Outlet } from "react-router-dom";
import "@css/style.css";   // global style
import "@css/admin/css.css"; // admin-specific style
import AdminNav from "@views/admin/includes/nav";
import AdminFooter from "@views/admin/includes/footer";

export default function AdminLayout() {
  return (
    <div className="admin-layout mx-auto ">
      <AdminNav />   {/* ✅ nav at the top */}
      <div className="admin-content mt-4 w-[95%] p-4">
        <Outlet />
      </div>
      <AdminFooter /> {/* ✅ footer at the bottom */}
    </div>
  );
}
