// reactfront/src/routes/admin/prod.tsx
import type { RouteObject } from "react-router-dom";
import ProdList from "@views/admin/prod/ProdList";   // paginated list
import ProdAdd from "@views/admin/prod/ProdAdd";     // add form
import ProdEdit from "@views/admin/prod/ProdEdit";   // edit form

const prodRoute: RouteObject = {
  path: "/admin/prod",
  children: [
    {
      index: true,                  // → /admin/prod
      Component: ProdList,
    },
    {
      path: "index/:catid?/:subcatid?",  
      // → /admin/prod/index
      // → /admin/prod/index/123
      // → /admin/prod/index/123/456
      Component: ProdList,
    },
    {
      path: "add/:catid?/:subcatid?",    
      // → /admin/prod/add
      // → /admin/prod/add/123
      // → /admin/prod/add/123/456
      Component: ProdAdd,
    },
    {
      path: "edit/:id",              // → /admin/prod/edit/789
      Component: ProdEdit,
    },
  ],
};

export default prodRoute;
