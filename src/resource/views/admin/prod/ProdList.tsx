// src/views/admin/ProdList.tsx
import { PUBLIC_BASE_URL } from "@config/config";
import { useProds } from "@hooks/admin/prod/useProds";
import Pagination from "@components/Pagination";
import TableHeader from "@components/common/TableHeader";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react"; // or your icon set (e.g. Tabler, Remix)
import Select from "react-select";


export default function ProdList() {

  const {
    prods,
    page,
    setPage,
    totalPages,
    pageSize,          
    setPageSize,
    orderByField,
    setOrderByField,
    orderByDirection,
    setOrderByDirection,
    selectedIds,
    toggleRow,
    toggleAll,
    inverseSelection,
    message,
    handleDelete, handleDeleteMany,
    search,       
    setSearch,
    resetAll,
    catid,setCatid,
    cats, catsLoading,
    subcatid, setSubcatid,
    subcats, subcatsLoading,

  } = useProds(5);

  const catOptions = cats.map((cat) => ({ value: String(cat.id), label: cat.name }));
  const subcatOptions = subcats.map((subcat) => ({ value: String(subcat.id), label: subcat.name }));



  return (
    <>
    <div style={{ padding: 20 }}>
      <div className="flex items-center gap-4 py-2">
        <h2 className="text-lg font-semibold"> Products</h2>
        <Link
          to="/admin/prod/add"
          className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          <Icon icon="tabler:plus" className="w-4 h-4" />
          <span>Add Product</span>
        </Link>
        <button
          type="button"
          onClick={resetAll}
          className="px-2 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center justify-center"
        >
          <Icon icon="tabler:refresh" className="w-4 h-4" />
        </button>
      </div>


        {message && (
        <div className="mb-4 text-sm">
          <p className={message.startsWith("❌") ? "text-red-600" : "text-green-600"}>
            {message}
          </p>
        </div>
      )}

      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => { setPage(1); setSearch(e.target.value); }}
          placeholder="Search by name..."
          className="border px-2 py-1 w-64"
        />

        <div className="w-48">
          <Select
            options={catOptions}
            value={catOptions.find((o) => o.value === catid) ?? null}
            onChange={(option) => { setCatid(option?.value ?? ""); setPage(1); }}
            isLoading={catsLoading}
            isClearable
            placeholder="All Categories"
          />
        </div>


        <div className="w-48">
          <Select
            options={subcatOptions}         
            value={subcatOptions.find((o) => o.value === subcatid) ?? null}         
            onChange={(option) => { setSubcatid(option?.value ?? ""); setPage(1); }}       
            isLoading={subcatsLoading}         isClearable        
            placeholder="All Subcategories"       />      
        </div>  

        <select
          value={pageSize}
          onChange={(e) => {
            setPage(1); // reset to first page when changing size
            setPageSize(Number(e.target.value));
          }}
          className="border px-2 py-1">
          {[5, 10, 25, 50, 100, 250].map(size => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </select>


      </div>

      <table className="table-auto w-full border-collapse border border-gray-300 text-sm">
        <TableHeader
          columns={[
            { key: "id", label: "ID", sortable: true, sortField: "id" },
            { key: "name", label: "Name", sortable: true, sortField: "name" },
            { key: "category", label: "Category", sortable: true, sortField: "catid" },
            { key: "subcat", label: "Subcategory", sortable: true, sortField: "subcatid" },
            { key: "img", label: "Image" },
            { key: "filer", label: "File" },
            { key: "action", label: "Action" },
          ]}
          selectedIds={selectedIds}
          totalRows={prods.length}
          toggleAll={toggleAll}
          orderByField={orderByField}
          orderByDirection={orderByDirection}
          setOrderByField={setOrderByField}
          setOrderByDirection={setOrderByDirection}
        />
        <tbody>
          {prods.map((prod) => (
            <tr key={prod.id}>
              <td className="border px-2 py-1">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(prod.id)}
                  onChange={() => toggleRow(prod.id)}
                />
              </td>
              <td className="border px-2 py-1">{prod.id}</td>
              <td className="border px-2 py-1">{prod.name}</td>
              <td className="border px-2 py-1">{prod.catName ?? "—"}</td>
              <td className="border px-2 py-1">{prod.subcatName ?? "—"}</td>


              <td className="border px-2 py-1">
                {prod.img2 ? (
                  <a href={`${PUBLIC_BASE_URL}${prod.img}`} target="_blank" rel="noopener noreferrer">
                    <img src={`${PUBLIC_BASE_URL}${prod.img2}`} alt={prod.name} className="h-12" />
                  </a>
                ) : ""}
              </td>
              <td className="border px-2 py-1">
                {prod.filer ? (
                  <a href={`${PUBLIC_BASE_URL}${prod.filer}`} target="_blank" rel="noopener noreferrer">
                    &raquo; Open File
                  </a>
                ) : ""}
              </td>

              <td className="border-t px-2 py-1 flex items-center gap-2">

                <button
                  type="button"
                  onClick={() => handleDelete(prod.id)}
                  className="text-red-600 hover:text-red-800"
                  title="Delete Product"
                >
                  <Icon icon="tabler:trash" className="w-5 h-5" />
                </button>

                {/* 👈 Add by category */}
                <Link
                  to={`/admin/prod/add/${prod.catid}`}
                  className="text-green-600 hover:text-green-800"
                  title={`Add Product to Category ${prod.catName ?? "this Category"}`}
                >
                  <Icon icon="tabler:plus" className="w-5 h-5" />
                </Link>

                {/* 👈 Add by category + subcategory */}
                <Link
                  to={`/admin/prod/add/${prod.catid}/${prod.subcatid}`}
                  className="text-green-600 hover:text-green-800"
                  title={`Add Product to Category ${prod.catName ?? "this Category"} Subcategory ${prod.subcatName ?? "this Subcategory"}`}
                >
                  <Icon icon="tabler:plus" className="w-5 h-5" />
                </Link>


                <Link
                  to={`/admin/prod/edit/${prod.id}`}
                  className="text-blue-600 hover:text-blue-800"
                  title="View/Edit Product"
                >
                  <Icon icon="tabler:pencil" className="w-5 h-5" />
                </Link>

                {/* 👈 cat and subcat names */}
                <span className="text-xs text-gray-500">
                  {prod.catName ?? "—"} / {prod.subcatName ?? "—"}
                </span>

              </td>


            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4">
        <button onClick={inverseSelection} className="bg-gray-300 px-3 py-1 rounded">
          Inverse Selection
        </button>

        {selectedIds.length > 0 && (
            <button
                onClick={handleDeleteMany}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
                Delete Selected ({selectedIds.length})
            </button>
        )}

      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
    </>
  );
}
