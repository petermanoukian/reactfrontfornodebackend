
import "@css/style.css";   // global style
import "@css/css.css";     // extra style for auth
import "@css/auth/css.css"; 
import { Outlet } from "react-router-dom";



export default function AuthLayout( ) {
  return (
    <div className="auth-layout">
            <Outlet />

    </div>
  );
}
