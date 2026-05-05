//reactfront\src\hooks\admin\prod\useProdAdd.ts
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; 
import {
  addProd,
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

export function useProdAdd() {

  const { catid: urlCatId } = useParams<{ catid?: string }>();  // ✅ grab from URL
  const { subcatid: urlSubCatId } = useParams<{ subcatid?: string }>();  // ✅ grab from URL


  const {
    name, setName,
    des, setDes,
    dess, setDess,
    catid, setCatid,
    subcatid, setSubcatid,
    filer, setFiler, img, setImg,
    message, setMessage,
    messages, setMessages,
    loading, setLoading,
    imgPreview, handleFilerChange,
    nameError, setNameError, catidError, setCatidError,
    subcatidError, setSubcatidError,
    fileError, setFileError,
    imgError, setImgError,
    nameChecking, setNameChecking,
    debounceRef,
    navigate,
    handleImgChange,
  } = useProdShared();


  const [cats, setCats] = useState<CatOption[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);
  const [subcats, setSubcats] = useState<SubCatOption[]>([]);
  const [subcatsLoading, setSubcatsLoading] = useState(false);



  useEffect(() => {
    setCatid(urlCatId ?? "");  // ✅ clears to "" when no param in URL
  }, [urlCatId, setCatid]);

  useEffect(() => {
    setSubcatid(urlSubCatId ?? "");  // ✅ clears to "" when no param in URL
  }, [urlSubCatId, setSubcatid]);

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
    const loadSubcats = async () => {
      try {
        setSubcatsLoading(true);

        const data = await fetchSubCatDropdown({ catid: Number(catid) });
        setSubcats(data);
      } catch (err: any) {
        const error = `❌ ${err.response?.data?.message ?? err.message}`;
        setMessage(error);
        setMessages([error]);
      } finally {
        setSubcatsLoading(false);
      }
    };

    if (catid && catid.trim() !== "") {
      loadSubcats();
    } else {
      setSubcats([]); // 👈 clear when no catid
    }
  }, [catid, setMessage, setMessages]);


  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    setNameError(null);

    const trimmedName = name.trim();
    const trimmedCatId = catid.trim();
    const trimmedSubCatId = subcatid.trim();

    if (trimmedName.length < 2) return;
    if (!trimmedCatId) return;
    if (!trimmedSubCatId) return;

    debounceRef.current = setTimeout(async () => {
      try {
        setNameChecking(true);

        await api.post("/admin/prod/check-name-add", {
          name: trimmedName,
          catid: Number(trimmedCatId),
          subcatid: Number(trimmedSubCatId),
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
  }, [name, catid, subcatid, debounceRef, setNameError, setNameChecking]);




  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setMessage(null);
    setMessages([]);
    setNameError(null);
    setCatidError(null);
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

      await addProd({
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
    name,
    setName,
    catid,
    setCatid,
    subcatid,
    setSubcatid,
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
    subcatidError, setSubcatidError,
    fileError,
    imgError,
    nameChecking,
    cats,
    catsLoading,
    subcats,
    subcatsLoading,
    handleImgChange,
    handleFilerChange,
    handleSubmit,
    des, setDes, 
    dess, setDess, 
  };
}