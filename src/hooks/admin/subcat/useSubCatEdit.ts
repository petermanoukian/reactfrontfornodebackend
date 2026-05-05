// reactfront\src\hooks\admin\subcat\useSubCatEdit.ts
import { useEffect, useState } from "react";
import {
  fetchSubCatById,
  updateSubCat,
  fetchCatDropdown,
  type CatOption,
} from "@services/admin/subcatService";
import api from "@api/client";

import { useSubCatShared } from "./useSubCatShared";

import {

  validateSubcatForm,
} from "@Requests/subcat/subcatValidation";



export function useSubCatEdit(id: number) {
  

  const [cats, setCats] = useState<CatOption[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);
  const {
    name, setName,
    catid, setCatid,
    filer, setFiler, img,
    message, setMessage,
    messages, setMessages,
    loading, setLoading,
    imgPreview, setImgPreview, 
    nameError, setNameError, catidError, setCatidError,
    fileError, setFileError,
    imgError, setImgError,
    nameChecking, setNameChecking,
    debounceRef,
    navigate,
    handleImgChange, handleFilerChange,
  } = useSubCatShared();


  // Load cat by ID
  useEffect(() => {
    const loadSubCat = async () => {
      try {
              setCatsLoading(true);
        const subcat = await fetchSubCatById(id);
        setName(subcat.name);
        setCatid(String(subcat.catid));
        const catsData = await fetchCatDropdown(subcat.catid);
        setCats(catsData);


        if (subcat.img2) setImgPreview(subcat.img2);
      } catch (err: any) {
        setMessage(`❌ ${err.message}`);
      }
    finally {
      setCatsLoading(false);
    }

    };
    loadSubCat();
  }, [id, setName, setCatid, setImgPreview, setMessage]);

  // Debounced name check (update)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setNameError(null);


    const trimmedName = name.trim();
    const trimmedCatId = catid.trim();

    if (trimmedName.length < 2) return;
    if (!trimmedCatId) return;

    debounceRef.current = setTimeout(async () => {
      try {
        setNameChecking(true);
        await api.post("/admin/subcat/check-name-update", { id, name: trimmedName, catid: Number(trimmedCatId) });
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
  }, [name, id, catid, debounceRef, setNameError, setNameChecking]);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setMessage(null);
    setMessages([]);
    setNameError(null);
    setCatidError(null);
    setImgError(null);
    setFileError(null);

    const result = validateSubcatForm({
      name,
      catid,
      img,
      filer,
      nameChecking,
      existingNameError: nameError,
    });

    setNameError(result.nameError);
    setCatidError(result.catidError);
    setImgError(result.imgError);
    setFileError(result.fileError);
    setMessages(result.messages);
    if (result.messages.length > 0) return;

    try {
      setLoading(true);
      
      await updateSubCat(id, {
        name: result.trimmedName,
        catid: result.numericCatId,
        img: img ?? undefined,
        filer: filer ?? undefined,
      });

      navigate("/admin/subcat");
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
    filer, setFiler,
    message, messages,
    loading,
    imgPreview,
    nameError, fileError, imgError, catidError, setCatidError,
    nameChecking,
    // handlers
    handleImgChange, handleFilerChange,
    handleSubmit,
    cats,
    catsLoading,
  };
}
