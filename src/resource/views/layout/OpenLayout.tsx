import { Outlet } from "react-router-dom";
import "@css/style.css";   // global style
import "@css/css.css";     // shared style


export default function OpenLayout() {
  return (
    <div className="open-layout">
      <Outlet />
    </div>
  );
}
