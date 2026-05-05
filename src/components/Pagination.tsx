// src/components/Pagination.tsx
interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  // Generate page numbers
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex gap-2 mt-4 items-center">
      {/* First */}
      <button
        disabled={page === 1}
        onClick={() => onPageChange(1)}
        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
      >
        First
      </button>

      {/* Prev */}
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
      >
        Prev
      </button>

      {/* Numbered pages */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 rounded ${
            p === page ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {p}
        </button>
      ))}

      {/* Next */}
      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
      >
        Next
      </button>

      {/* Last */}
      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(totalPages)}
        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
      >
        Last
      </button>
    </div>
  );
}
