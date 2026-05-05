// reactfront/src/Requests/cat/catValidation.ts

export const allowedImageTypes = [
  "image/jpeg",
  "image/jpg",
  "image/gif",
  "image/png",
  "image/webp",
  "image/tiff",
];

export const allowedFileTypes = [
  ...allowedImageTypes,
  "application/pdf",
  "text/plain",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/json",
  "text/html",
];

export type CatValidationResult = {
  messages: string[];
  nameError: string | null;
  imgError: string | null;
  fileError: string | null;
  trimmedName: string;
};

export function validateCatForm(params: {
  name: string;
  img: File | null;
  filer: File | null;
  nameChecking: boolean;
  existingNameError: string | null;
}): CatValidationResult {
  const { name, img, filer, nameChecking, existingNameError } = params;

  const messages: string[] = [];

  let nameError: string | null = null;
  let imgError: string | null = null;
  let fileError: string | null = null;

  const trimmedName = name.trim();

  if (!trimmedName) {
    nameError = "❌ Name is required.";
    messages.push(nameError);
  }

  if (existingNameError) {
    const error = existingNameError.startsWith("❌")
      ? existingNameError
      : `❌ ${existingNameError}`;

    nameError = error;
    messages.push(error);
  }

  if (nameChecking) {
    messages.push("⏳ Checking name...");
  }

  if (img && !allowedImageTypes.includes(img.type)) {
    imgError = `❌ Image type ${img.type} is not allowed.`;
    messages.push(imgError);
  }

  if (filer && !allowedFileTypes.includes(filer.type)) {
    fileError = `❌ File type ${filer.type} is not allowed.`;
    messages.push(fileError);
  }

  if (img && img.size > 20 * 1024 * 1024) {
    imgError = "❌ Image must not exceed 20MB.";
    messages.push(imgError);
  }

  if (filer && filer.size > 20 * 1024 * 1024) {
    fileError = "❌ File must not exceed 20MB.";
    messages.push(fileError);
  }

  return {
    messages,
    nameError,
    imgError,
    fileError,
    trimmedName,
  };
} 


