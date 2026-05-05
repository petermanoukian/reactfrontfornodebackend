//reactfront\src\hooks\admin\cat\useCatAdd.ts
import { useEffect } from "react";
import { addCat } from "@services/admin/catService";
import api from "@api/client";
import { validateCatForm } from "@Requests/cat/catValidation";
import { useCatShared } from "./useCatShared";

export function useCatAdd() {


    const {
      name, setName,
      img,
      filer, setFiler,
      messages, setMessages,
      loading, setLoading,
      imgPreview,
      nameError, setNameError,
      fileError, setFileError,
      imgError, setImgError,
      nameChecking, setNameChecking,
      debounceRef,
      navigate,
      handleImgChange, handleFilerChange,
    } = useCatShared();

  // Debounced name check
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setNameError(null);

    if (name.trim().length < 2) return;

    debounceRef.current = setTimeout(async () => {
      try {
        setNameChecking(true);
        await api.post("/admin/cat/check-name-add", { name: name.trim() });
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
  }, [debounceRef, name, setNameChecking, setNameError]);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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

      await addCat({
        name: result.trimmedName,
        img: img ?? undefined,
        filer: filer ?? undefined,
      });

      navigate("/admin/cat");
    } catch (err: any) {
      setMessages([`❌ ${err.message}`]);
    } finally {
      setLoading(false);
    }
  };

  return {
    // state
    name, setName, img,
    filer, setFiler,
    messages,
    loading,
    imgPreview,
    nameError,
    nameChecking,
    fileError, imgError,
    // handlers
    handleImgChange, handleFilerChange,
    handleSubmit,
  };
}