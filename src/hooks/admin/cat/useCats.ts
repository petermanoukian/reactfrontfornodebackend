// src/hooks/admin/cat/useCats.ts
import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";

import { fetchCats, deleteCat , deleteManyCats} from "@services/admin/catService";
import type { CatWithCounts } from "@services/admin/catService";

export function useCats(initialPageSize: number = 5) {
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [page, setPage] = useState(1);
  const location = useLocation();

  const [orderByField, setOrderByField] = useState<"id" | "name">("id");
  const [orderByDirection, setOrderByDirection] = useState<"asc" | "desc">("desc");

  const [cats, setCats] = useState<CatWithCounts[]>([]);
  const [total, setTotal] = useState(0);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadCats = useCallback(async () => {
    const result = await fetchCats(
      page,
      pageSize,
      orderByField,
      orderByDirection,
      search.trim()
    );

    setCats(result.data);
    setTotal(result.total);
    setSelectedIds([]);
  }, [page, pageSize, orderByField, orderByDirection, search]);

  const resetAll = useCallback(() => {
    setSearch("");
    setPage(1);
    setSelectedIds([]);
    setOrderByDirection("desc");
    setOrderByField("id");
    setMessage("");
  }, []);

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

    const delay = search.trim().length >= 3 ? 500 : 0;

    debounceRef.current = setTimeout(() => {
      loadCats().catch((err) => {
        console.error("Error fetching cats:", err);
      });
    }, delay);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [loadCats, location.search, search]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const result = await deleteCat(id);

      setMessage(result.message);
      await loadCats(); // ✅ reloads full page back to 5 records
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
    if (selectedIds.length === cats.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(cats.map((c) => c.id));
    }
  };

  const inverseSelection = () => {
    const newSelection = cats
      .map((c) => c.id)
      .filter((id) => !selectedIds.includes(id));

    setSelectedIds(newSelection);
  };


  const handleDeleteMany = async () => {
    if (!window.confirm(`Delete ${selectedIds.length} selected categories and all their subcategories and products?`)) return;
    try {
        await deleteManyCats(selectedIds);
        setSelectedIds([]);
        setMessage(`✅ Deleted ${selectedIds.length} categories`);
        await loadCats();
    } catch (err: any) {
        setMessage(`❌ ${err.message}`);
    }
};

  const totalPages = Math.ceil(total / pageSize);

  return {
    cats,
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
    handleDelete,
    search,
    setSearch,
    resetAll,
    reloadCats: loadCats,handleDeleteMany
  };
}