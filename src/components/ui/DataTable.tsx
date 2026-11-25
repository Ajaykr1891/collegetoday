"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Pagination } from "./Pagination";
import { EmptyState } from "./EmptyState";

export interface Column<T> {
  key: string;
  header: string;
  /** How to show this column's cell. */
  cell: (row: T) => React.ReactNode;
  /** Provide to make the column sortable. */
  sortValue?: (row: T) => string | number;
  /** Extra classes for the cell (e.g. "text-right"). */
  className?: string;
}

type Sort = { key: string; dir: "asc" | "desc" } | null;

/**
 * Responsive data table with sorting and pagination.
 * - Wide screens: a normal table. Phones: each row becomes a card with labels.
 * - NOTE: `columns` contain functions, so use this inside a Client Component
 *   (a file starting with "use client"), not directly in a Server Component page.
 * Sorting/pagination here run in the browser on the rows you pass in (demo mode).
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  caption,
  pageSize = 8,
  empty,
}: {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Describes the table for screen readers. */
  caption: string;
  pageSize?: number;
  empty?: React.ReactNode;
}) {
  const [sort, setSort] = useState<Sort>(null);
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const get = col.sortValue;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      const cmp = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "en-IN");
      return sort.dir === "asc" ? cmp : -cmp;
    });
  }, [rows, sort, columns]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const visible = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    setPage(1);
    setSort((s) => (s?.key !== key ? { key, dir: "asc" } : s.dir === "asc" ? { key, dir: "desc" } : null));
  };

  if (rows.length === 0) {
    return <>{empty ?? <EmptyState title="Nothing to show" description="No records match the current filters." />}</>;
  }

  return (
    <div>
      {/* Tablet and desktop: real table */}
      <div className="hidden overflow-x-auto rounded-3xl bg-white shadow-card md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b border-navy-100 bg-navy-50 text-xs font-bold uppercase tracking-wider text-navy-700">
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : c.sortValue ? "none" : undefined}
                    className={clsx("px-5 py-3.5", c.className)}
                  >
                    {c.sortValue ? (
                      <button type="button" onClick={() => toggleSort(c.key)} className="inline-flex items-center gap-1.5 uppercase tracking-wider hover:text-navy-900">
                        {c.header}
                        {active ? sort.dir === "asc" ? <ArrowUp className="h-3.5 w-3.5" aria-hidden /> : <ArrowDown className="h-3.5 w-3.5" aria-hidden /> : <ArrowUpDown className="h-3.5 w-3.5 opacity-50" aria-hidden />}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100">
            {visible.map((row) => (
              <tr key={rowKey(row)} className="transition hover:bg-navy-50/60">
                {columns.map((c) => (
                  <td key={c.key} className={clsx("px-5 py-4 align-middle text-navy-800", c.className)}>
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one card per row */}
      <ul className="space-y-3 md:hidden" aria-label={caption}>
        {visible.map((row) => (
          <li key={rowKey(row)} className="rounded-3xl bg-white p-5 shadow-card">
            <dl className="space-y-2.5">
              {columns.map((c, i) => (
                <div key={c.key} className={clsx("flex items-start justify-between gap-4", i === 0 && "border-b border-navy-100 pb-3")}>
                  <dt className="shrink-0 text-xs font-bold uppercase tracking-wider text-navy-500">{c.header}</dt>
                  <dd className="min-w-0 text-right text-sm font-medium text-navy-900">{c.cell(row)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-navy-500" aria-live="polite">
          Showing {(safePage - 1) * pageSize + 1}-{Math.min(safePage * pageSize, sorted.length)} of {sorted.length}
        </p>
        <Pagination page={safePage} pageCount={pageCount} onPageChange={setPage} />
      </div>
    </div>
  );
}
