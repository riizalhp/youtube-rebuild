
import React from 'react';

export interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T extends { id: string }> {
  data: T[];
  columns: Column<T>[];
}

const DataTable = <T extends { id: string }>({ data, columns }: DataTableProps<T>) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-dark-3">
        <thead className="bg-dark-3/50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.header}
                scope="col"
                className={`px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-3">
          {data.length > 0 ? data.map((item) => (
            <tr key={item.id} className="hover:bg-dark-3/50 transition-colors">
              {columns.map((col, index) => (
                <td
                  key={`${item.id}-${index}`}
                  className={`px-6 py-4 whitespace-nowrap text-sm text-gray-200 ${col.className || ''}`}
                >
                  {typeof col.accessor === 'function'
                    ? col.accessor(item)
                    : String(item[col.accessor as keyof T])}
                </td>
              ))}
            </tr>
          )) : (
              <tr>
                  <td colSpan={columns.length} className="text-center py-12 text-gray-400">
                      No items match your filter.
                  </td>
              </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
