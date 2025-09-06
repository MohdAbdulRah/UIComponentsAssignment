import React from 'react';
import { clsx } from 'clsx';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  /** Optional: choose single or multiple selection */
  selectionMode?: 'single' | 'multiple';
  /** Optional: supply custom row id extractor (defaults to index) */
  getRowId?: (row: T, index: number) => string | number;
  className?: string;
  emptyState?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  selectionMode = 'multiple',
  getRowId,
  className,
  emptyState
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('asc');
  const [selected, setSelected] = React.useState<Set<string | number>>(new Set());

  const rowId = (row: T, idx: number) => (getRowId ? getRowId(row, idx) : idx);

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return data;
    const copy = [...data];
    copy.sort((a, b) => {
      const va = a[col.dataIndex];
      const vb = b[col.dataIndex];
      const sa = String(va ?? '');
      const sb = String(vb ?? '');
      return sortDir === 'asc' ? sa.localeCompare(sb) : sb.localeCompare(sa);
    });
    return copy;
  }, [data, columns, sortKey, sortDir]);

  const toggleSelect = (id: string | number, row: T) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (selectionMode === 'single') {
        next.clear();
        next.add(id);
      } else {
        next.has(id) ? next.delete(id) : next.add(id);
      }
      if (onRowSelect) {
        const selectedRows = sortedData.filter((r, i) => next.has(rowId(r, i)));
        onRowSelect(selectedRows);
      }
      return next;
    });
  };

  const allChecked = selectable && sortedData.length > 0 && sortedData.every((r, i) => selected.has(rowId(r, i)));
  const someChecked = selectable && sortedData.some((r, i) => selected.has(rowId(r, i))) && !allChecked;

  const toggleAll = () => {
    if (!selectable || selectionMode === 'single') return;
    setSelected((prev) => {
      const next = new Set<string | number>();
      if (prev.size !== sortedData.length) {
        sortedData.forEach((r, i) => next.add(rowId(r, i)));
      }
      if (onRowSelect) {
        const selectedRows = sortedData.filter((r, i) => next.has(rowId(r, i)));
        onRowSelect(selectedRows);
      }
      return next;
    });
  };

  const handleSort = (key: string, sortable?: boolean) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className={clsx('w-full overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800', className)}>
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800/50">
          <tr>
            {selectable && selectionMode === 'multiple' && (
              <th scope="col" className="w-10 p-3">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={allChecked}
                  ref={(el) => {
                    if (el) el.indeterminate = someChecked;
                  }}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={clsx('text-left p-3 font-semibold select-none', col.sortable && 'cursor-pointer')}
                onClick={() => handleSort(col.key, col.sortable)}
                aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              >
                <div className="inline-flex items-center gap-1">
                  {col.title}
                  {col.sortable && (
                    <span aria-hidden="true" className="text-xs opacity-70">
                      {sortKey === col.key ? (sortDir === 'asc' ? '▲' : '▼') : '⇵'}
                    </span>
                  )}
                </div>
              </th>
            ))}
            {selectable && selectionMode === 'single' && <th className="w-10 p-3">Select</th>}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-6 text-center">
                <span role="status" aria-live="polite" className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span className="ml-2">Loading…</span>
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-6 text-center text-gray-500 dark:text-gray-400">
                {emptyState ?? 'No data to display'}
              </td>
            </tr>
          ) : (
            sortedData.map((row, idx) => {
              const id = rowId(row, idx);
              const isSel = selected.has(id);
              return (
                <tr key={String(id)} className={clsx('border-t border-gray-100 dark:border-gray-800', isSel && 'bg-blue-50/60 dark:bg-blue-900/20')}>
                  {selectable && selectionMode === 'multiple' && (
                    <td className="p-3 align-middle">
                      <input
                        type="checkbox"
                        aria-label={`Select row ${idx + 1}`}
                        checked={isSel}
                        onChange={() => toggleSelect(id, row)}
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key} className="p-3 align-middle">
                      {c.render ? c.render(row[c.dataIndex], row) : String(row[c.dataIndex] ?? '')}
                    </td>
                  ))}
                  {selectable && selectionMode === 'single' && (
                    <td className="p-3 align-middle">
                      <input
                        type="radio"
                        name="row-select"
                        aria-label={`Select row ${idx + 1}`}
                        checked={isSel}
                        onChange={() => toggleSelect(id, row)}
                      />
                    </td>
                  )}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;