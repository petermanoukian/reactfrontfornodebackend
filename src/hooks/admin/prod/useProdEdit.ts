// reactfront\src\hooks\admin\subcat\useSubCatEdit.ts
import { useEffect, useState } from "react";
import {
  fetchProdById,
  updateProd,
  fetchCatDropdown,
  fetchSubCatDropdown,
  type CatOption,
  type SubCatOption,
} from "@services/admin/prodService";
import api from "@api/client";

import { useProdShared } from "./useProdShared";

import {

  validateProdForm,
} from "@Requests/prod/prodValidation"; 



export function useProdEdit(id: number) {
  

  const [cats, setCats] = useState<CatOption[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);
  const [subcats, setSubcats] = useState<SubCatOption[]>([]);
  const [subcatsLoading, setSubcatsLoading] = useState(false);


  const {
    name, setName,
    catid, setCatid,
    subcatid, setSubcatid,
    des, setDes,
    dess, setDess,
    filer, setFiler, img,
    message, setMessage,
    messages, setMessages,
    loading, setLoading,
    imgPreview, setImgPreview, 
    nameError, setNameError, 
    catidError, setCatidError,
    subcatidError, setSubcatidError,
    fileError, setFileError,
    imgError, setImgError,
    nameChecking, setNameChecking,
    debounceRef,
    navigate,
    handleImgChange, handleFilerChange,
  } = useProdShared();


  // Load cat by ID
  useEffect(() => {
    const loadProd = async () => {
      try {
        setCatsLoading(true);
        setSubcatsLoading(true);
        const prod = await fetchProdById(id);
        setName(prod.name);
        setDes(prod.des ?? "");
        setDess(prod.dess ?? "");
        setCatid(String(prod.catid));
        setSubcatid(String(prod.subcatid));
        const catsData = await fetchCatDropdown(prod.catid);
        setCats(catsData);

        const subcatsData = await fetchSubCatDropdown({
          catid: prod.catid,
          id: prod.subcatid ?? null,
        });
        setSubcats(subcatsData);

        if (prod.img2) setImgPreview(prod.img2);
      } catch (err: any) {
        setMessage(`❌ ${err.message}`);
      }
    finally {
      setCatsLoading(false);
      setSubcatsLoading(false);
    }

    };
    loadProd();
  }, [id, setName, setCatid, setSubcatid, setImgPreview, setMessage]);



  useEffect(() => {
    const loadSubcats = async () => {
      try {
        setSubcatsLoading(true);
        if (catid && catid.trim() !== "") {
          const data = await fetchSubCatDropdown({
            catid: Number(catid),
            id: subcatid ? Number(subcatid) : null,
          });
          setSubcats(data);
        } else {
          setSubcats([]);
        }
      } catch (err: any) {
        setMessage(`❌ ${err.message}`);
      } finally {
        setSubcatsLoading(false);
      }
    };

    loadSubcats();
  }, [catid, subcatid, setMessage]);



  // Debounced name check (update)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setNameError(null);


    const trimmedName = name.trim();
    const trimmedCatId = catid.trim();
    const trimmedSubcatId = subcatid.trim();

    if (trimmedName.length < 2) return;
    if (!trimmedCatId) return;
    if (!trimmedSubcatId) return;

    debounceRef.current = setTimeout(async () => {
      try {
        setNameChecking(true);
        await api.post("/admin/prod/check-name-update", { id, name: trimmedName, catid: Number(trimmedCatId), subcatid: Number(trimmedSubcatId) });
        setNameError(null);
      } catch (err: any) {
        if (err.response?.status === 400) {
          setNameError(err.response.data.message ?? "Name already exists.");
        }
      } finally {
        setNameChecking(false);
      }
    }, 800);

    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [name, id, catid, subcatid, debounceRef, setNameError, setNameChecking]);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setMessage(null);
    setMessages([]);
    setNameError(null);
    setCatidError(null);
    setSubcatidError(null);
    setImgError(null);
    setFileError(null);

    const result = validateProdForm({
      name,
      catid,
      subcatid,
      img,
      filer,
      nameChecking,
      existingNameError: nameError,
            des: des.trim(),       // ✅ sent to backend
      dess: dess.trim(),  

    });

    setNameError(result.nameError);
    setCatidError(result.catidError);
    setSubcatidError(result.subcatidError);
    setImgError(result.imgError);
    setFileError(result.fileError);
    setMessages(result.messages);
    if (result.messages.length > 0) return;

    try {
      setLoading(true);
      
      await updateProd(id, {
        name: result.trimmedName,
        catid: result.numericCatId,
        subcatid: result.numericSubcatId,
        img: img ?? undefined,
        filer: filer ?? undefined,
        des: des.trim(),
        dess: dess.trim(),
      });

      navigate("/admin/prod");
    } catch (err: any) {
      const error = `❌ ${err.message}`;
      setMessage(error);
      setMessages([error]);
    } finally {
      setLoading(false);
    }
  };

  return {
    // state
    name, setName,
    catid,setCatid,
    subcatid, setSubcatid,
    des, setDes,
    dess, setDess,  
    filer, setFiler,
    message, messages,
    loading,
    imgPreview,
    nameError, fileError, imgError, catidError, setCatidError,
    subcatidError, setSubcatidError,
    nameChecking,
    // handlers
    handleImgChange, handleFilerChange,
    handleSubmit,
    cats,
    catsLoading,
    subcats,
    subcatsLoading,
  };
}
