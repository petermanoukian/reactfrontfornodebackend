// reactfront/src/views/admin/subcat/SubCatEdit.tsx
import { useParams } from "react-router-dom";
import { useSubCatEdit } from "@hooks/admin/subcat/useSubCatEdit";

import { Link } from "react-router-dom";
import { Icon } from "@iconify/react"; // or your icon set (e.g. Tabler, Remix)
import { PUBLIC_BASE_URL } from "@config/config";
import Select from "react-select";

export default function SubCatEdit() {
  const { id } = useParams<{ id: string }>();
  const {
    name, setName,
    img, filer, 
    message, messages,imgError, fileError,
    loading,
    imgPreview,
    nameError,
    nameChecking,
    cats,
    catsLoading,   catid, setCatid, catidError, setCatidError,
    handleImgChange,handleFilerChange,
    handleSubmit,
  } = useSubCatEdit(Number(id));

  const catOptions = cats.map((cat) => ({ value: String(cat.id), label: cat.name }));

  return (
    <div className="admin-content mt-4 mx-auto max-w-3xl w-full p-4">
      <div className="flex items-center gap-4 py-2">
        <h2 className="mb-4">Edit Subcategory</h2>
        <Link
          to="/admin/subcat"
          className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          <Icon icon="tabler:eye" className="w-4 h-4" />
          <span>View Subcategories</span>
        </Link>

      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">



        <div>
          <label className="block mb-1 font-semibold">Category {catid}</label>

            <Select
              options={catOptions}
              value={catOptions.find((o) => o.value === catid) ?? null}
              onChange={(option) => {
                setCatid(option?.value ?? "");
                setCatidError(null);  // ✅ clear error on selection
              }}
              isLoading={catsLoading}
              isClearable
              placeholder="Select category"
              className={catidError ? "border border-red-500 rounded" : ""}
            />


          {catidError && (
            <p className="text-sm text-red-500 mt-1">{catidError}</p>
          )}
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-semibold">Subcategory Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Subcategory name"
            className={`border p-2 w-full ${nameError ? "border-red-500" : ""}`}
            
          />
          {nameChecking && <p className="text-sm text-gray-400 mt-1">⏳ Checking...</p>}
          {nameError    && <p className="text-sm text-red-500 mt-1"> {nameError}</p>}
        </div>

        {/* Image */}
        <div>
          <label className="block mb-1 font-semibold">Image</label>
          <div className="flex items-center gap-3 border rounded p-2 w-full">
            <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded shrink-0">
              Browse
              <input
                type="file"
                accept=".jpg,.jpeg,.gif,.png,.tiff,.webp"
                onChange={handleImgChange}
                className="hidden"
              />
            </label>
            <span className="text-sm text-gray-500 truncate">
              {img ? img.name : "No file chosen"}
            </span>
          </div>
          {imgPreview && (
              <img 
                src={imgPreview.startsWith("blob:") ? imgPreview : `${PUBLIC_BASE_URL}${imgPreview}`} 
                alt="Preview" 
                className="mt-2 max-h-48 rounded border object-contain" 
              />    
        )}
          {imgError    && <p className="text-sm text-red-500 mt-1"> {imgError}</p>}
        </div>

        {/* Attachment */}
        <div>
          <label className="block mb-1 font-semibold">Attachment</label>
          <div className="flex items-center gap-3 border rounded p-2 w-full">
            <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded shrink-0">
              Browse
              <input
                type="file"
                accept=".jpg,.jpeg,.gif,.png,.tiff,.webp,.pdf,.txt,.doc,.docx,.xls,.xlsx,.json,.html"
                onChange={handleFilerChange}
                className="hidden"
              />
            </label>
            <span className="text-sm text-gray-500 truncate">
              {filer ? filer.name : "No file chosen"}
            </span>
          </div>
          {fileError    && <p className="text-sm text-red-500 mt-1"> {fileError}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !!nameError || nameChecking || !!fileError  || !!imgError}
          className="bg-blue-600 text-white px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Saving..." : "Update"}
        </button>
      </form>

      {message && <p className="mt-4">{message}</p>}
      {messages && <p className="mt-4"> {messages}</p>}
    </div>
  );
}

