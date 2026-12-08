
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMagnifyingGlass,
    faChevronLeft,
    faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

const DataTable = ({
    columns = [],
    data = [],
    rowKey = "id",
    search = "",
    onSearchChange,
    searchPlaceholder = "Search...",
    filter = null,
    filterValue = "all",
    onFilterChange,
    currentPage = 1,
    totalPages = 1,
    total = 0,
    from = 0,
    to = 0,
    onPageChange,
    loading = false,
    itemLabel = "items",
    emptyTitle = "No data found",
    emptyDescription = "Try changing your search or filter.",
    emptyIcon = null,
}) => {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

                <div className="relative w-full sm:max-w-sm">
                    <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder={searchPlaceholder}
                        className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                    />
                </div>

                {filter && (
                    <select
                        value={filterValue}
                        onChange={(e) => onFilterChange(e.target.value)}
                        className="h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 sm:w-44"
                    >
                        {filter.options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">

                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className={`px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-gray-500 ${
                                        column.headerClassName || ""
                                    }`}
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-6 py-12 text-center text-sm text-gray-500"
                                >
                                    Loading {itemLabel}...
                                </td>
                            </tr>
                        ) : data.length > 0 ? (
                            data.map((item, index) => (
                                <tr
                                    key={
                                        typeof rowKey === "function"
                                            ? rowKey(item)
                                            : item[rowKey]
                                    }
                                    className="transition hover:bg-gray-50/70"
                                >
                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className={`px-6 py-4 ${
                                                column.cellClassName || ""
                                            }`}
                                        >
                                            {column.render
                                                ? column.render(item, index)
                                                : item[column.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-6 py-12 text-center"
                                >
                                    <div className="flex flex-col items-center">
                                        {emptyIcon && (
                                            <FontAwesomeIcon
                                                icon={emptyIcon}
                                                className="mb-3 text-3xl text-gray-300"
                                            />
                                        )}

                                        <p className="text-sm font-semibold text-gray-600">
                                            {emptyTitle}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {emptyDescription}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-sm text-gray-500">
                    Showing{" "}
                    <span className="font-semibold text-gray-800">
                        {from || 0}
                    </span>
                    {" "}to{" "}
                    <span className="font-semibold text-gray-800">
                        {to || 0}
                    </span>
                    {" "}of{" "}
                    <span className="font-semibold text-gray-800">
                        {total}
                    </span>
                    {" "}{itemLabel}
                </p>

                <div className="flex items-center gap-1">

                    <button
                        type="button"
                        disabled={currentPage <= 1 || loading}
                        onClick={() => onPageChange(currentPage - 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1
                    ).map((page) => (
                        <button
                            key={page}
                            type="button"
                            disabled={loading}
                            onClick={() => onPageChange(page)}
                            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
                                currentPage === page
                                    ? "bg-gray-900 text-white"
                                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        type="button"
                        disabled={currentPage >= totalPages || totalPages === 0 || loading}
                        onClick={() => onPageChange(currentPage + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>

                </div>
            </div>

        </div>
    );
};

export default DataTable;
