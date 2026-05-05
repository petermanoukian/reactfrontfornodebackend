// reactfront\src\hooks\admin\prod\useProds.ts
import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { useParams } from "react-router-dom"; 
import { fetchProds, deleteProd, fetchCatDropdown, deleteManyProds,fetchSubCatDropdown } from "@services/admin/prodService";
import type { ProdDetails, CatOption, SubCatOption } from "@services/admin/prodService";


export function useProds(initialPageSize: number = 5) {
  const location = useLocation();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [orderByField, setOrderByField] = useState<"id" | "name" | "catid" | "subcatid">("id");
  const [orderByDirection, setOrderByDirection] = useState<"asc" | "desc">("desc");

  const [prods, setProds] = useState<ProdDetails[]>([]);
  
  const [total, setTotal] = useState(0);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { catid: urlCatId } = useParams<{ catid?: string }>();  // ✅ grab from URL
  const { subcatid: urlSubCatId } = useParams<{ subcatid?: string }>();  // ✅ grab from URL

  const [catid, setCatid] = useState(urlCatId ?? "");
  const [subcatid, setSubcatid] = useState(urlSubCatId ?? "");

  const [cats, setCats] = useState<CatOption[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);

  const [subcats, setSubcats] = useState<SubCatOption[]>([]);
  const [subcatsLoading, setSubcatsLoading] = useState(false);

  useEffect(() => {
    setCatid(urlCatId ?? "");
  }, [urlCatId]);

    useEffect(() => {
    setSubcatid(urlSubCatId ?? "");
  }, [urlSubCatId]);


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

  useEffect(() => {
    const loadSubcats = async () => {
      try {
        setSubcatsLoading(true);
        const data = await fetchSubCatDropdown({
          catid: catid ? Number(catid) : null,
          id: subcatid ? Number(subcatid) : null,
        });
        setSubcats(data);
      } catch (err: any) {
        console.error("Failed to load subcategories:", err.message);
      } finally {
        setSubcatsLoading(false);
      }
    };

    loadSubcats();
  }, [catid, subcatid]); // 👈 re-run when either catid or subcatid changes




  const loadProds = useCallback(async () => {
    const result = await fetchProds(
      page,
      pageSize,
      orderByField,
      orderByDirection,
      search.trim(),
      catid, 
      subcatid,
    );

    setProds(result.data);
    setTotal(result.total);
    setSelectedIds([]);
  }, [page, pageSize, orderByField, orderByDirection, search, catid, subcatid]);

  const resetAll = useCallback(() => {
    setSearch("");
    setPage(1);
    setSelectedIds([]);
    setOrderByDirection("desc");
    setOrderByField("id");
    setMessage("");
    setCatid(urlCatId ?? ""); 
    setSubcatid(urlSubCatId ?? "");
     // ✅ reset to URL param, not blank
  }, [urlCatId, urlSubCatId]);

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
      loadProds().catch((err) => {
        console.error("Error fetching products:", err);
      });
    }, trimmed.length >= 3 ? 500 : 0);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [loadProds, location.search, search]);

 

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const result = await deleteProd(id);

      setMessage(result.message);
      await loadProds(); // ✅ reloads full page back to 5 records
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
      if (!window.confirm(`Delete ${selectedIds.length} selected products?`)) return;
      try {
          await deleteManyProds(selectedIds);
          setSelectedIds([]);
          setMessage(`✅ Deleted ${selectedIds.length} products`);
          await loadProds();
      } catch (err: any) {
          setMessage(`❌ ${err.message}`);
      }
  };



  const totalPages = Math.ceil(total / pageSize);

  return {
    prods,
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
    reloadProds: loadProds,catid,setCatid,
    subcatid, setSubcatid,
    cats, catsLoading, subcatsLoading,
  };
}