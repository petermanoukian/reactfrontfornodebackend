// reactfront/src/routes/admin/cat.tsx
import type { RouteObject } from "react-router-dom";
import CatList from "@views/admin/cat/CatList";   // paginated list
import CatAdd from "@views/admin/cat/CatAdd";     // add form
import CatEdit from "@views/admin/cat/CatEdit";   // edit form

const catRoute: RouteObject = {
  path: "/admin/cat",
  children: [
    {
      index: true,          // default route → /admin/cat
      Component: CatList,
    },
    {
      path: "add",          // → /admin/cat/add
      Component: CatAdd,
    },
    {
      path: "edit/:id",     // → /admin/cat/edit/123
      Component: CatEdit,
    },
  ],
};

export default catRoute;
