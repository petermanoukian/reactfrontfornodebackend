// reactfront/src/hooks/admin/cat/useCatEdit.ts
import { useEffect } from "react";
import { fetchCatById, updateCat } from "@services/admin/catService";
import api from "@api/client";


import { validateCatForm } from "@Requests/cat/catValidation";
import { useCatShared } from "./useCatShared";

export function useCatEdit(id: number) {

    const {
    name, setName,
    img,
    filer, setFiler,
    messages, setMessages,
    message, setMessage,
    imgPreview, setImgPreview,
    loading, setLoading,
    nameError, setNameError,
    fileError, setFileError,
    imgError, setImgError,
    nameChecking, setNameChecking,
    debounceRef,
    navigate,
    handleImgChange,handleFilerChange,
  } = useCatShared();
  // Load cat by ID
  useEffect(() => {
    const loadCat = async () => {
      try {
        const cat = await fetchCatById(id);
        setName(cat.name);
        if (cat.img2) setImgPreview(cat.img2);
      } catch (err: any) {
        setMessage(`❌ ${err.message}`);
      }
    };
    loadCat();
  }, [id, setImgPreview, setMessage, setName]);

  // Debounced name check (update)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setNameError(null);

    if (name.trim().length < 2) return;

    debounceRef.current = setTimeout(async () => {
      try {
        setNameChecking(true);
        await api.post("/admin/cat/check-name-update", { id, name: name.trim() });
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
  }, [name, id, debounceRef, setNameError, setNameChecking]);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setMessage(null);
    setMessages([]);
    setNameError(null);
    setImgError(null);
    setFileError(null);

    const result = validateCatForm({
      name,
      img,
      filer,
      nameChecking,
      existingNameError: nameError,
    });

    setNameError(result.nameError);
    setImgError(result.imgError);
    setFileError(result.fileError);
    setMessages(result.messages);



    if (result.messages.length > 0) {
      return;
    }

    try {
      setLoading(true);

      await updateCat(id, {
        name: result.trimmedName,
        img: img ?? undefined,
        filer: filer ?? undefined,
      });

      navigate("/admin/cat");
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
    filer, setFiler,
    message, messages,
    loading,
    imgPreview,
    nameError, fileError, imgError,
    nameChecking,
    // handlers
    handleImgChange,handleFilerChange,
    handleSubmit,
  };
}
