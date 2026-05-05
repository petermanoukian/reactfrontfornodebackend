// reactfront/src/routes/admin/subcat.tsx
import type { RouteObject } from "react-router-dom";
import SubCatList from "@views/admin/subcat/SubCatList";   // paginated list
import SubCatAdd from "@views/admin/subcat/SubCatAdd";     // add form
import SubCatEdit from "@views/admin/subcat/SubCatEdit";   // edit form

const subcatRoute: RouteObject = {
  path: "/admin/subcat",
  children: [
    {
      index: true,             // → /admin/subcat
      Component: SubCatList,
    },
    {
      path: "index/:catid?",   // → /admin/subcat/index or /admin/subcat/index/123
      Component: SubCatList,
    },
    {
      path: "add/:catid?",     // → /admin/subcat/add or /admin/subcat/add/123
      Component: SubCatAdd,
    },
    {
      path: "edit/:id",        // → /admin/subcat/edit/456
      Component: SubCatEdit,
    },
  ],
};


export default subcatRoute;
