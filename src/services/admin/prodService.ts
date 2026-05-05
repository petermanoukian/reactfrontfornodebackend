//reactfront\src\services\admin\prodService.ts
import api from "@api/client";

// Payload from the form
export interface ProdPayload {
  name: string;
  catid: number;
  subcatid: number;
  img?: File;     // optional image
  filer?: File;   // optional file
  des?: string;   // ✅ optional short description
  dess?: string;  // ✅ optional long description
}

// Response type from backend
export interface Prod {
  id: number;
  catid: number;
  subcatid: number;
  name: string;
  img?: string;
  img2?: string;
  filer?: string;
  des?: string;    // ✅ backend returns these too
  dess?: string;
  created_at?: Date;
  updated_at?: Date;
}


// 👈 extends Prod, adds joined fields, no counts needed
export interface ProdDetails extends Prod {
  catName?: string;
  subcatName?: string;
}

export type CatOption = {
  id: number;
  name: string;
};


export type SubCatOption = {
  id: number;
  name: string;
  catid: number;
};

export async function fetchCatDropdown(
  catid?: number | string | null
): Promise<CatOption[]> {
  try {
    const url =
      catid !== undefined && catid !== null && String(catid) !== ""
        ? `/admin/cat/dropdown/view/${catid}`
        : "/admin/cat/dropdown/view";

    const response = await api.get(url);

    return response.data.cats ?? [];
  } catch (err: any) {
    console.error("fetchCatDropdown error:", err.response?.data ?? err);

    const message =
      err.response?.data?.error ??
      err.response?.data?.message ??
      "Failed to fetch category dropdown";

    throw new Error(message);
  }
}

// SubCat dropdown — optional catid filter sent as query param 👈
export async function fetchSubCatDropdown(
  params: { catid?: number | string | null; id?: number | string | null }
): Promise<SubCatOption[]> {
  try {
    const body: Record<string, any> = {};
    if (params.catid !== undefined && params.catid !== null && String(params.catid) !== "") {
      body.catid = Number(params.catid);
    }
    if (params.id !== undefined && params.id !== null && String(params.id) !== "") {
      body.id = Number(params.id);
    }

    const response = await api.post("/admin/subcat/dropdown/view", body);
    return response.data.subcats ?? [];
  } catch (err: any) {
    const message =
      err.response?.data?.error ??
      err.response?.data?.message ??
      "Failed to fetch subcategory dropdown";
    throw new Error(message);
  }
}


export async function addProd(payload: ProdPayload): Promise<Prod> {
  try {
    const formData = new FormData();
    formData.append("name", payload.name.trim());
    formData.append("catid", String(payload.catid));
    formData.append("subcatid", String(payload.subcatid));
    if (payload.img) formData.append("img", payload.img);
    if (payload.filer) formData.append("filer", payload.filer);

    if (payload.des !== undefined) formData.append("des", payload.des.trim());
    if (payload.dess !== undefined) formData.append("dess", payload.dess.trim());

    const response = await api.post<Prod>("/admin/prod/store", formData);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.errors?.[0] 
      ?? err.response?.data?.message 
      ?? "Failed to add Product";
    throw new Error(message);
  }
}


export async function fetchProds(
  page: number,
  pageSize: number,
  orderByField: "id" | "name" | "catid" | "subcatid" = "id",
  orderByDirection: "asc" | "desc" = "desc",
  search: string = "",
  catid?: number | string | null,
  subcatid?: number | string | null
): Promise<{ data: ProdDetails[]; total: number; catid?: number | null; subcatid?: number | null }> {
  try {
    const trimmedSearch = search.trim();

    const params: Record<string, any> = {
      page,
      pageSize,
      orderByField,
      orderByDirection,
    };

    if (catid !== undefined && catid !== null && String(catid) !== "") {
      params.catid = catid;
    }

    if (subcatid !== undefined && subcatid !== null && String(subcatid) !== "") {
      params.subcatid = subcatid;
    }

    if (trimmedSearch.length >= 3) {
      params.searchMode = "like";
      params.searchOperator = "OR";
      params.searchFields = ["prod.name", "catName", "subcatName"];
      params.search = trimmedSearch;
    }

    const response = await api.get("/admin/prod/list", {
      params,
    });

    return response.data;
  } catch (err: any) {
    console.error("list prods error:", err);
    const message =
      err.response?.data?.error ??
      err.response?.data?.message ??
      "Failed to list products";
    throw new Error(message);
  }
}


export async function fetchProdById(id: number): Promise<Prod> {
  try {
    const response = await api.get(`/admin/prod/edit/${id}`);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to fetch product";
    throw new Error(message);
  }
}


export async function updateProd(id: number, payload: ProdPayload): Promise<Prod> {
  try {
    const formData = new FormData();
    formData.append("name", payload.name.trim());
    formData.append("catid", String(payload.catid));
    formData.append("subcatid", String(payload.subcatid)); 
    if (payload.img) formData.append("img", payload.img);
    if (payload.filer) formData.append("filer", payload.filer);
    if (payload.des !== undefined) formData.append("des", payload.des.trim());
    if (payload.dess !== undefined) formData.append("dess", payload.dess.trim());

    const response = await api.put<Prod>(`/admin/prod/update/${id}`, formData);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.errors?.[0]
      ?? err.response?.data?.message
      ?? "Failed to update product";
    throw new Error(message);
  }
}



// ✅ Delete existing cat
export async function deleteProd(id: number): Promise<{ message: string }> {
  try {
    const response = await api.delete(`/admin/prod/delete/${id}`);
    return response.data; // { message: "Product deleted successfully" }
    
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to delete product";
    throw new Error(message);
  }
}


export async function deleteManyProds(ids: number[]): Promise<{ message: string }> {
  try {
    const response = await api.delete("/admin/prod/delete-many", { data: { ids } });
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to delete products";
    throw new Error(message);
  }
}



