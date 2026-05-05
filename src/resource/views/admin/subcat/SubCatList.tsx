// src/views/admin/SubCatList.tsx
import { PUBLIC_BASE_URL } from "@config/config";
import { useSubCats } from "@hooks/admin/subcat/useSubCats";
import Pagination from "@components/Pagination";
import TableHeader from "@components/common/TableHeader";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react"; // or your icon set (e.g. Tabler, Remix)
import Select from "react-select";


export default function SubCatList() {

  const {
    subcats,
    page,
    setPage,
    pageSize,          
    setPageSize,
    totalPages,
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

  } = useSubCats(5);

  const catOptions = cats.map((cat) => ({ value: String(cat.id), label: cat.name }));

  return (
    <>
    <div style={{ padding: 20 }}>
      <div className="flex items-center gap-4 py-2">
        <h2 className="text-lg font-semibold"> Subcategories</h2>
        <Link
          to="/admin/subcat/add"
          className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          <Icon icon="tabler:plus" className="w-4 h-4" />
          <span>Add Subcategory</span>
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

        <select
          value={pageSize}
          onChange={(e) => {
            setPage(1); // reset to first page when changing size
            setPageSize(Number(e.target.value));
          }}
          className="border px-2 py-1"
        >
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
            { key: "img", label: "Image" },
            { key: "filer", label: "File" },
            { key: "action", label: "Action" },
          ]}
          selectedIds={selectedIds}
          totalRows={subcats.length}
          toggleAll={toggleAll}
          orderByField={orderByField}
          orderByDirection={orderByDirection}
          setOrderByField={setOrderByField}
          setOrderByDirection={setOrderByDirection}
        />
        <tbody>
          {subcats.map((subcat) => (
            <tr key={subcat.id}>
              <td className="border px-2 py-1">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(subcat.id)}
                  onChange={() => toggleRow(subcat.id)}
                />
              </td>
              <td className="border px-2 py-1">{subcat.id}</td>
              <td className="border px-2 py-1">{subcat.name}</td>
              <td className="border px-2 py-1">{subcat.catName ?? "—"}</td>             
              <td className="border px-2 py-1">
                {subcat.img2 ? (
                  <a href={`${PUBLIC_BASE_URL}${subcat.img}`} target="_blank" rel="noopener noreferrer">
                    <img src={`${PUBLIC_BASE_URL}${subcat.img2}`} alt={subcat.name} className="h-12" />
                  </a>
                ) : ""}
              </td>
              <td className="border px-2 py-1">
                {subcat.filer ? (
                  <a href={`${PUBLIC_BASE_URL}${subcat.filer}`} target="_blank" rel="noopener noreferrer">
                    &raquo; Open File
                  </a>
                ) : ""}
              </td>
              <td className="border-t px-2 py-1 flex items-center gap-2">

                <button
                  type="button"
                  onClick={() => {
                      handleDelete(subcat.id);
                  }}
                  className="text-red-600 hover:text-red-800"
                  title="Delete Subcategory"
                >
                  <Icon icon="tabler:trash" className="w-5 h-5" />
                </button>


                <Link
                  to={`/admin/subcat/add/${subcat.catid}`}
                  className="text-green-600 hover:text-green-800"
                  title="Add Subcategory to this Category"
                >
                  <Icon icon="tabler:plus" className="w-5 h-5" />
                </Link>

                <Link
                  to={`/admin/subcat/edit/${subcat.id}`}
                  className="text-blue-600 hover:text-blue-800"
                  title="View/Edit Subcategory"
                >
                  <Icon icon="tabler:pencil" className="w-5 h-5" />
                </Link>

                {/* NEW: Add Product */}
                <Link
                  to={`/admin/prod/add/${subcat.catid}/${subcat.id}`}
                  className="text-yellow-600 hover:text-yellow-800"
                  title="Add Product to this Subcategory"
                >
                  <Icon icon="tabler:plus" className="w-5 h-5" />
                </Link>

                {/* NEW: View Products */}
                <Link
                  to={`/admin/prod/index/${subcat.catid}/${subcat.id}`}
                  className="text-orange-600 hover:text-orange-800"
                  title="View Products in this Subcategory"
                >
                  <Icon icon="tabler:package" className="w-5 h-5" />
                </Link>

                <span>
                  {subcat.prodCount} Products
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
