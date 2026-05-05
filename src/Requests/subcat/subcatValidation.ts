// reactfront/src/Requests/subcat/subcatValidation.ts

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

export type SubcatValidationResult = {
  messages: string[];
  nameError: string | null;
  catidError: string | null;
  imgError: string | null;
  fileError: string | null;
  trimmedName: string;
  trimmedCatId: string;
  numericCatId: number;
};

export function validateSubcatForm(params: {
  name: string;
  catid: string;
  img: File | null;
  filer: File | null;
  nameChecking: boolean;
  existingNameError: string | null;
}): SubcatValidationResult {
  const { name, catid, img, filer, nameChecking, existingNameError } = params;

  const messages: string[] = [];

  let nameError: string | null = null;
  let catidError: string | null = null;
  let imgError: string | null = null;
  let fileError: string | null = null;

  const trimmedName = name.trim();
  const trimmedCatId = catid.trim();
  const numericCatId = Number(trimmedCatId);

  if (!trimmedName) {
    nameError = "❌ Name is required.";
    messages.push(nameError);
  }

  if (!trimmedCatId || !numericCatId) {
    catidError = "❌ Category is required.";
    messages.push(catidError);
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
    catidError,
    imgError,
    fileError,
    trimmedName,
    trimmedCatId,
    numericCatId,
  };
}
