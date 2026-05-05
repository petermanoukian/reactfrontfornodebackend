// reactfront/src/hooks/admin/cat/useCatShared.ts
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { allowedImageTypes, allowedFileTypes } from "@Requests/cat/catValidation";

export function useCatShared() {
  const [name, setName] = useState("");
  const [img, setImg] = useState<File | null>(null);
  const [filer, setFiler] = useState<File | null>(null);

  const [message, setMessage] = useState<string | null>(null);
  const [messages, setMessages] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [imgPreview, setImgPreview] = useState<string | null>(null);

  const [nameError, setNameError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [imgError, setImgError] = useState<string | null>(null);

  const [nameChecking, setNameChecking] = useState(false);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();

  const handleImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    setImg(file);
    setImgError(null);

    if (!file) {
      setImgPreview(null);
      return;
    }

    if (!allowedImageTypes.includes(file.type)) {
      setImgPreview(null);
      setImgError(`❌ Image type ${file.type} is not allowed.`);
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setImgPreview(null);
      setImgError("❌ Image must not exceed 20MB.");
      return;
    }

    setImgPreview(URL.createObjectURL(file));
  };


  const handleFilerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    setFiler(file);
    setFileError(null);

    if (!file) return;

    if (!allowedFileTypes.includes(file.type)) {
      setFileError(`❌ File type ${file.type} is not allowed.`);
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setFileError("❌ File must not exceed 20MB.");
    }
  };

  return {
    name, setName,
    img, setImg,
    filer, setFiler,

    message, setMessage,
    messages, setMessages,

    loading, setLoading,
    imgPreview, setImgPreview,

    nameError, setNameError,
    fileError, setFileError,
    imgError, setImgError,

    nameChecking, setNameChecking,

    debounceRef,
    navigate,
    handleImgChange, handleFilerChange,
  };
}