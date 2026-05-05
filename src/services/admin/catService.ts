//reactfront\src\services\admin\catService.ts
import api from "@api/client";

// Payload from the form
export interface CatPayload {
  name: string;
  img?: File;    // optional image
  filer?: File;  // optional file
}

// Response type from backend
export interface Cat {
  id: number;
  name: string;
  img?: string;      // large image path
  img2?: string;     // thumbnail path
  filer?: string;    // file path
  created_at?: Date;
  updated_at?: Date;
}

// Extended type with counts
export interface CatWithCounts extends Cat {
  subcatCount: number;
  prodCount: number;
}

export async function addCat(payload: CatPayload): Promise<Cat> {
  try {
    const formData = new FormData();
    formData.append("name", payload.name.trim());
    if (payload.img) formData.append("img", payload.img);
    if (payload.filer) formData.append("filer", payload.filer);

    const response = await api.post<Cat>("/admin/cat/store", formData);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.errors?.[0] 
      ?? err.response?.data?.message 
      ?? "Failed to add category";
    throw new Error(message);
  }
}


export async function fetchCats(
  page: number,
  pageSize: number,
  orderByField: "id" | "name" = "id",
  orderByDirection: "asc" | "desc" = "desc",
  search: string = ""
): Promise<{ data: CatWithCounts[]; total: number }> {
  try {
    const trimmedSearch = search.trim();

    const params: Record<string, any> = {
      page,
      pageSize,
      orderByField,
      orderByDirection,
    };

    if (trimmedSearch.length >= 3) {
      params.searchMode = "like";
      params.searchOperator = "AND";
      params.searchFields = "name";
      params.name = trimmedSearch;
    }

    const response = await api.get("/admin/cat/list", {
      params,
    });

    return response.data;
  } catch (err: any) {
    const message =
      err.response?.data?.message ?? "Failed to fetch categories";

    throw new Error(message);
  }
}

export async function fetchCatById(id: number): Promise<Cat> {
  try {
    const response = await api.get(`/admin/cat/edit/${id}`);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to fetch category";
    throw new Error(message);
  }
}



export async function updateCat(id: number, payload: CatPayload): Promise<Cat> {
  try {
    const formData = new FormData();
    formData.append("name", payload.name.trim());
    if (payload.img) formData.append("img", payload.img);
    if (payload.filer) formData.append("filer", payload.filer);

    const response = await api.put<Cat>(`/admin/cat/update/${id}`, formData);
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.errors?.[0]
      ?? err.response?.data?.message
      ?? "Failed to update category";
    throw new Error(message);
  }
}


// ✅ Delete existing cat
export async function deleteCat(id: number): Promise<{ message: string }> {
  try {
    const response = await api.delete(`/admin/cat/delete/${id}`);
    return response.data; // { message: "Category deleted successfully" }
    
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to delete category";
    throw new Error(message);
  }
}


export async function deleteManyCats(ids: number[]): Promise<{ message: string }> {
  try {
    const response = await api.delete("/admin/cat/delete-many", { data: { ids } });
    return response.data;
  } catch (err: any) {
    const message = err.response?.data?.message ?? "Failed to delete categories";
    throw new Error(message);
  }
}
