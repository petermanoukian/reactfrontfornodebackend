// src/hooks/admin/cat/useSubCats.ts
import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { useParams } from "react-router-dom"; 
import { fetchSubCats, deleteSubCat, fetchCatDropdown, deleteManySubCats } from "@services/admin/subcatService";
import type { SubCatWithCounts, CatOption } from "@services/admin/subcatService";


export function useSubCats(initialPageSize: number = 5) {
  const [pageSize, setPageSize] = useState(initialPageSize);
  const location = useLocation();

  const [page, setPage] = useState(1);
  const [orderByField, setOrderByField] = useState<"id" | "name" | "catid">("id");
  const [orderByDirection, setOrderByDirection] = useState<"asc" | "desc">("desc");


  const [subcats, setSubcats] = useState<SubCatWithCounts[]>([]);
  const [total, setTotal] = useState(0);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { catid: urlCatId } = useParams<{ catid?: string }>();
  const [catid, setCatid] = useState(urlCatId ?? "");

  const [cats, setCats] = useState<CatOption[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);

  useEffect(() => {
    setCatid(urlCatId ?? "");
  }, [urlCatId]);


  useEffect(() => {
    const loadCats = async () => {
      try {
        setCatsLoading(true);
        const data = await fetchCatDropdown();
        setCats(data);
      } catch (err: any) {
        console.error("Failed to load categories:", err.message);
      } finally {
        setCatsLoading(false);
      }
    };

    loadCats();
  }, []);


  const loadSubCats = useCallback(async () => {
    const result = await fetchSubCats(
      page,
      pageSize,
      orderByField,
      orderByDirection,
      search.trim(),
      catid  // ✅ use URL param directly
    );

    setSubcats(result.data);
    setTotal(result.total);
    setSelectedIds([]);
  }, [page, pageSize, orderByField, orderByDirection, search, catid]);

  const resetAll = useCallback(() => {
    setSearch("");
    setPage(1);
    setSelectedIds([]);
    setOrderByDirection("desc");
    setOrderByField("id");
    setMessage("");
    setCatid(urlCatId ?? "");  // ✅ reset to URL param, not blank
  }, [urlCatId]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    if (!params.has("entry")) return;

    const timer = setTimeout(() => {
      resetAll();
    }, 0);

    return () => clearTimeout(timer);
  }, [location.search, resetAll]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const trimmed = search.trim();

    debounceRef.current = setTimeout(() => {
      loadSubCats().catch((err) => {
        console.error("Error fetching subcats:", err);
      });
    }, trimmed.length >= 3 ? 500 : 0);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [loadSubCats, location.search, search]);



  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this subcategory?")) return;

    try {
      const result = await deleteSubCat(id);

      setMessage(result.message);
      await loadSubCats(); // ✅ reloads full page back to 5 records
    } catch (err: any) {
      setMessage(`❌ ${err.message}`);
    }
  };

  const toggleRow = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === subcats.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(subcats.map((c) => c.id));
    }
  };

  const inverseSelection = () => {
    const newSelection = subcats
      .map((c) => c.id)
      .filter((id) => !selectedIds.includes(id));

    setSelectedIds(newSelection);
  };



  const handleDeleteMany = async () => {
      if (!window.confirm(`Delete ${selectedIds.length} selected subcategories and all their products?`)) return;
      try {
          await deleteManySubCats(selectedIds);
          setSelectedIds([]);
          setMessage(`✅ Deleted ${selectedIds.length} subcategories`);
          await loadSubCats();
      } catch (err: any) {
          setMessage(`❌ ${err.message}`);
      }
  };



  const totalPages = Math.ceil(total / pageSize);

  return {
    subcats,
    total,
    page,
    setPage,
    pageSize,          
    setPageSize,
    totalPages,
    orderByField,
    setOrderByField,
    orderByDirection,
    setOrderByDirection,
    selectedIds,
    toggleRow,
    toggleAll,
    inverseSelection,
    message,
    handleDelete, handleDeleteMany,
    search,
    setSearch,
    resetAll,
    reloadSubCats: loadSubCats,catid,setCatid,
    cats, catsLoading, 
  };
}