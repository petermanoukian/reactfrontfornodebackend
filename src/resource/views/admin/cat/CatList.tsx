// src/views/admin/CatList.tsx
import { PUBLIC_BASE_URL } from "@config/config";
import { useCats } from "@hooks/admin/cat/useCats";
import Pagination from "@components/Pagination";
import TableHeader from "@components/common/TableHeader";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react"; // or your icon set (e.g. Tabler, Remix)


export default function CatList() {

  const {
    cats,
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
    handleDelete,
    search,       
    setSearch,
    resetAll,
    handleDeleteMany
  } = useCats(5);

  return (
    <>
    <div style={{ padding: 20 }}>
      <div className="flex items-center gap-4 py-2">
        <h2 className="text-lg font-semibold"> Categories</h2>
        <Link
          to="/admin/cat/add"
          className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
          <Icon icon="tabler:plus" className="w-4 h-4" />
          <span>Add Category</span>
        </Link>
        <button
          type="button"
          onClick={resetAll}
          className="px-2 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center justify-center">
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

      <div className="mb-4 flex items-center gap-4">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          placeholder="Search by name..."
          className="border px-2 py-1 w-64"
        />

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
            { key: "img", label: "Image" },
            { key: "filer", label: "File" },
            { key: "action", label: "Action" },
          ]}
          selectedIds={selectedIds}
          totalRows={cats.length}
          toggleAll={toggleAll}
          orderByField={orderByField}
          orderByDirection={orderByDirection}
          setOrderByField={setOrderByField}
          setOrderByDirection={setOrderByDirection}
        />
        <tbody>
          {cats.map((cat) => (
            <tr key={cat.id}>
              <td className="border px-2 py-1">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(cat.id)}
                  onChange={() => toggleRow(cat.id)}
                />
              </td>
              <td className="border px-2 py-1">{cat.id}</td>
              <td className="border px-2 py-1">{cat.name}</td>
              <td className="border px-2 py-1">
                {cat.img2 ? (
                  <a href={`${PUBLIC_BASE_URL}${cat.img}`} target="_blank" rel="noopener noreferrer">
                    <img src={`${PUBLIC_BASE_URL}${cat.img2}`} alt={cat.name} className="h-12" />
                  </a>
                ) : ""}
              </td>
              <td className="border px-2 py-1">
                {cat.filer ? (
                  <a href={`${PUBLIC_BASE_URL}${cat.filer}`} target="_blank" rel="noopener noreferrer">
                    &raquo; Open File
                  </a>
                ) : ""}
              </td>
              <td className="border-t px-2 py-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDelete(cat.id)}
                  className="text-red-600 hover:text-red-800"
                  title="Delete Category"
                >
                  <Icon icon="tabler:trash" className="w-5 h-5" />
                </button>

                <Link
                  to={`/admin/cat/edit/${cat.id}`}
                  className="text-blue-600 hover:text-blue-800"
                  title="View/Edit Category"
                >
                  <Icon icon="tabler:pencil" className="w-5 h-5" />
                </Link>

                {/* New links for subcategories */}
                <Link
                  to={`/admin/subcat/index/${cat.id}`}
                  className="text-green-600 hover:text-green-800"
                  title="View Subcategories"
                >
                  <Icon icon="tabler:list" className="w-5 h-5" />
                </Link>

                <Link
                  to={`/admin/subcat/add/${cat.id}`}
                  className="text-purple-600 hover:text-purple-800"
                  title="Add Subcategory"
                >
                  <Icon icon="tabler:plus" className="w-5 h-5" />
                </Link>

                <span>
                  {cat.subcatCount} Subcategories 
                </span>

                {/* NEW: Add Product */}
                <Link
                  to={`/admin/prod/add/${cat.id}`}
                  className="text-yellow-600 hover:text-yellow-800"
                  title="Add Product to this Category"
                >
                  <Icon icon="tabler:plus" className="w-5 h-5" />
                </Link>

                {/* NEW: View Products */}
                <Link
                  to={`/admin/prod/index/${cat.id}`}
                  className="text-orange-600 hover:text-orange-800"
                  title="View Products in this Category">
                  <Icon icon="tabler:package" className="w-5 h-5" />
                </Link>
                <span>
                  {cat.prodCount} Products
                </span>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 flex items-center gap-3">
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
