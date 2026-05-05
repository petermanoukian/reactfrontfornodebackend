type SortDirection = "asc" | "desc";

interface SortableColumn<TColumnKey extends string, TSortField extends string> {
  key: TColumnKey;
  label: string;
  sortable?: boolean;
  sortField?: TSortField;
}

interface TableHeaderProps<TColumnKey extends string, TSortField extends string> {
  columns: SortableColumn<TColumnKey, TSortField>[];
  selectedIds: number[];
  totalRows: number;
  toggleAll: () => void;
  orderByField: TSortField;
  orderByDirection: SortDirection;
  setOrderByField: React.Dispatch<React.SetStateAction<TSortField>>;
  setOrderByDirection: React.Dispatch<React.SetStateAction<SortDirection>>;
}

export default function TableHeader<
  TColumnKey extends string,
  TSortField extends string
>({
  columns,
  selectedIds,
  totalRows,
  toggleAll,
  orderByField,
  orderByDirection,
  setOrderByField,
  setOrderByDirection,
}: TableHeaderProps<TColumnKey, TSortField>) {
  const toggleSort = (field: TSortField) => {
    if (orderByField === field) {
      setOrderByDirection(orderByDirection === "asc" ? "desc" : "asc");
    } else {
      setOrderByField(field);
      setOrderByDirection("asc");
    }
  };

  const renderArrows = (field: TSortField) => {
    if (orderByField === field) {
      return orderByDirection === "asc" ? "↑" : "↓";
    }
    return "↑↓";
  };

  return (
    <thead>
      <tr className="bg-gray-200">
        <th className="border px-2 py-1">
          <input
            type="checkbox"
            checked={selectedIds.length === totalRows && totalRows > 0}
            onChange={toggleAll}
          />
        </th>

        {columns.map((col) => (
          <th
            key={col.key}
            className={`border px-2 py-1 ${col.sortable ? "cursor-pointer" : ""}`}
            onClick={
              col.sortable && col.sortField
                ? () => toggleSort(col.sortField!)
                : undefined
            }
          >
            {col.label}{" "}
            {col.sortable && col.sortField && (
              <span className="ml-1">{renderArrows(col.sortField)}</span>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}