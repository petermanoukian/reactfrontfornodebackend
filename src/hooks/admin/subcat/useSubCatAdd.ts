//reactfront\src\hooks\admin\subcat\useSubCatAdd.ts
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; 
import {
  addSubCat,
  fetchCatDropdown,
  type CatOption,
} from "@services/admin/subcatService";
import api from "@api/client";
import { useSubCatShared } from "./useSubCatShared";

import {

  validateSubcatForm,
} from "@Requests/subcat/subcatValidation";

export function useSubCatAdd() {

  const { catid: urlCatId } = useParams<{ catid?: string }>();  // ✅ grab from URL


  const {
    name, setName,
    catid, setCatid,
    filer, setFiler, img, setImg,
    message, setMessage,
    messages, setMessages,
    loading, setLoading,
    imgPreview, handleFilerChange,
    nameError, setNameError, catidError, setCatidError,
    fileError, setFileError,
    imgError, setImgError,
    nameChecking, setNameChecking,
    debounceRef,
    navigate,
    handleImgChange,
  } = useSubCatShared();


  const [cats, setCats] = useState<CatOption[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);

  useEffect(() => {
    setCatid(urlCatId ?? "");  // ✅ clears to "" when no param in URL
  }, [urlCatId, setCatid]);


  useEffect(() => {
    const loadCats = async () => {
      try {
        setCatsLoading(true);

        const data = await fetchCatDropdown(catid);
        setCats(data);
      } catch (err: any) {
        const error = `❌ ${err.response?.data?.message ?? err.message}`;
        setMessage(error);
        setMessages([error]);
      } finally {
        setCatsLoading(false);
      }
    };

    loadCats();
  }, [catid, setMessage, setMessages]);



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

        await api.post("/admin/subcat/check-name-add", {
          name: trimmedName,
          catid: Number(trimmedCatId),
        });

        setNameError(null);
      } catch (err: any) {
        if (err.response?.status === 400) {
          setNameError(`❌ ${err.response.data.message ?? "Name already exists."}`);
        }
      } finally {
        setNameChecking(false);
      }
    }, 800);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [name, catid, debounceRef, setNameError, setNameChecking]);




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

      await addSubCat({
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
    name,
    setName,
    catid,
    setCatid,
    img,
    setImg,
    filer,
    setFiler,
    message,
    messages,
    loading,
    imgPreview,
    nameError,
    catidError, setCatidError,
    fileError,
    imgError,
    nameChecking,
    cats,
    catsLoading,
    handleImgChange,
    handleFilerChange,
    handleSubmit,
  };
}