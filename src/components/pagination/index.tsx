"use client";
import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
export const LIMITS = [25, 50, 100, 200] as const;
export type LimitType = (typeof LIMITS)[number];
interface IPagination {
  page: number;
  totalPages: number;
  limit: LimitType;
  onChangePage: (newPage: number) => void;
  onChangeLimit?: (newLimit: number) => void;
}
export default function Pagination({ page = 100, totalPages = 10, limit, onChangePage, onChangeLimit }: IPagination) {
  const handleChangePage = (thisPage: number) => {
    if (thisPage !== page && thisPage > 0 && thisPage <= totalPages) onChangePage(thisPage);
    return true;
  };
  const handleChangeLimit = (newLimit: string) => {
    const thisLimit = Number(newLimit);
    if (thisLimit !== limit && thisLimit >= LIMITS[0] && thisLimit < LIMITS[LIMITS.length - 1] && onChangeLimit) onChangeLimit(thisLimit);
    return true;
  };
  return (
    <div className="flex flex-1 items-center justify-between text-black">
      <div className="w-fit">
        <b className="text-blue-700">Total: </b>
        {onChangeLimit ? (
          <select
            className="ext-black w-17 ml-3 pl-2 pr-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            defaultValue={limit}
            onChange={({ target }) => handleChangeLimit(target.value)}
          >
            {LIMITS.map((key: number) => (
              <option key={key}>{key}</option>
            ))}
          </select>
        ) : (
          limit
        )}
      </div>
      <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md text-black">
        {page > 1 && (
          <button
            onClick={() => handleChangePage(page - 1)}
            className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 inset-ring inset-ring-gray-700 hover:bg-white/5 focus:z-20 focus:outline-offset-0"
          >
            <ChevronLeftIcon />
          </button>
        )}
        <button
          aria-current="page"
          style={page !== 1 ? { border: "1px solid black" } : {}}
          onClick={() => handleChangePage(1)}
          className={`${
            page == 1 && "bg-indigo-500 text-white"
          } relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500`}
        >
          1
        </button>
        {page > 3 && (
          <div
            aria-current="page"
            className="relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            ...
          </div>
        )}
        {page - 1 > 1 && (
          <button
            onClick={() => handleChangePage(page - 1)}
            className="relative inline-flex items-center px-4 py-2 text-sm font-semibold inset-ring inset-ring-gray-700 hover:bg-white/5 focus:z-20 focus:outline-offset-0"
          >
            {page - 1}
          </button>
        )}
        {page >= 2 && totalPages > 2 && page < totalPages && (
          <div className="bg-indigo-500 text-white relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
            {page}
          </div>
        )}
        {page + 1 < totalPages && (
          <button
            onClick={() => handleChangePage(page + 1)}
            className="relative inline-flex items-center px-4 py-2 text-sm font-semibold inset-ring inset-ring-gray-700 hover:bg-white/5 focus:z-20 focus:outline-offset-0"
          >
            {page + 1}
          </button>
        )}

        {page < totalPages - 2 && (
          <div
            aria-current="page"
            className="relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            ...
          </div>
        )}
        {totalPages > 1 && (
          <button
            style={{ border: "1px solid black" }}
            onClick={() => handleChangePage(totalPages)}
            className={`${
              page == totalPages && "bg-indigo-500 text-white"
            } text-black relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500`}
          >
            {totalPages}
          </button>
        )}
        {page < totalPages && (
          <button
            onClick={() => handleChangePage(page + 1)}
            className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 inset-ring inset-ring-gray-700 hover:bg-white/5 focus:z-20 focus:outline-offset-0"
          >
            <ChevronRightIcon />
          </button>
        )}
      </nav>
    </div>
  );
}
