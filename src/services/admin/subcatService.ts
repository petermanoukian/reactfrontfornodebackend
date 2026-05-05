//reactfront\src\services\admin\subcatService.ts

import api from "@api/client";


// Payload from the form
export interface SubCatPayload {
  name: string;
  catid:number,
  img?: File;    // optional image
  filer?: File;  // optional file
}

// Response type from backend
export interface SubCat {
  id: number;
  catid:number;
  name: string;
  img?: string;      // large image path
  img2?: string;     // thumbnail path
  filer?: string;    // file path
  created_at?: Date;
  updated_at?: Date;
}

// Extended type with counts
export interface SubCatWithCounts extends SubCat {
  prodCount: number;
  catName?: string;
}

export type CatOption = {
  id: number;
  name: string;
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

export async function addSubCat(payload: SubCatPayload): Promise<SubCat> {
  try {
    const formData = new FormData();
    formData.append("name", payload.name.trim());
    formData.append("catid", String(payload.catid));
    if (payload.img) formData.append("img", payload.img);
    if (payload.filer) formData.append("filer", payload.filer);

    const response = await api.post<SubCat>("/admin/subcat/store", formData);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.errors?.[0] 
      ?? err.response?.data?.message 
      ?? "Failed to add Subcategory";
    throw new Error(message);
  }
}


export async function fetchSubCats(
  page: number,
  pageSize: number,
  orderByField: "id" | "name" | "catid" = "id",
  orderByDirection: "asc" | "desc" = "desc",
  search: string = "",
  catid?: number | string | null
): Promise<{ data: SubCatWithCounts[]; total: number; catid?: number | null }> {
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

    if (trimmedSearch.length >= 3) {
      params.searchMode = "like";
      params.searchOperator = "OR";

      params.searchFields = ["subcat.name", "cat.name"];

      params["subcat.name"] = trimmedSearch;
      params["cat.name"] = trimmedSearch;
    }

    const response = await api.get("/admin/subcat/list", {
      params,
    });

    return response.data;
  } catch (err: any) {
    const message =
      err.response?.data?.message ?? "Failed to fetch subcategories";

    throw new Error(message);
  }
} 


export async function fetchSubCatById(id: number): Promise<SubCat> {
  try {
    const response = await api.get(`/admin/subcat/edit/${id}`);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to fetch subcategory";
    throw new Error(message);
  }
}


export async function updateSubCat(id: number, payload: SubCatPayload): Promise<SubCat> {
  try {
    const formData = new FormData();
    formData.append("name", payload.name.trim());
    formData.append("catid", String(payload.catid));
    if (payload.img) formData.append("img", payload.img);
    if (payload.filer) formData.append("filer", payload.filer);

    const response = await api.put<SubCat>(`/admin/subcat/update/${id}`, formData);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.errors?.[0]
      ?? err.response?.data?.message
      ?? "Failed to update subcategory";
    throw new Error(message);
  }
}



// ✅ Delete existing cat
export async function deleteSubCat(id: number): Promise<{ message: string }> {
  try {
    const response = await api.delete(`/admin/subcat/delete/${id}`);
    return response.data; // { message: "SubCategory deleted successfully" }
    
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to delete subcategory";
    throw new Error(message);
  }
}


export async function deleteManySubCats(ids: number[]): Promise<{ message: string }> {
  try {
    const response = await api.delete("/admin/subcat/delete-many", { data: { ids } });
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to delete subcategories";
    throw new Error(message);
  }
}



