
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLayerGroup,
    faPlus,
    faTrash,
    faBoxOpen,
    faCircleCheck,
    faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";

import { api } from "@/lib/api";
import DataTable from "@/components/admin/common/DataTable";
import SummaryCard from "@/components/admin/common/SummaryCard";
import { toast } from "react-toastify";
import { createPortal } from "react-dom";
import categoryColumns from "@/components/admin/categories/categoryColumns";

import {
    getCategoryCache,
    setCategoryCache,
    clearCategoryCache,
} from "@/lib/categoryCache";

// Category table columns

const CategoryTable = () => {
    // Category data
    const [categoriesData, setCategoriesData] = useState([]);

    // Loading and error
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Search and filter
    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [filterValue, setFilterValue] = useState("all");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);

    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        total: 0,
        from: 0,
        to: 0,
    });

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    // Search debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            setAppliedSearch(search.trim());
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    // Reset page when search or filter changes
    useEffect(() => {
        setCurrentPage(1);
    }, [appliedSearch, filterValue]);

    // Fetch categories from API

    // Fetch categories from API or cache
    useEffect(() => {
        let active = true;

        const fetchCategories = async () => {
            const params = new URLSearchParams({
                page: String(currentPage),
                per_page: "5",
            });

            if (appliedSearch) {
                params.set("search", appliedSearch);
            }

            if (filterValue !== "all") {
                params.set(
                    "status",
                    filterValue === "active" ? "1" : "0"
                );
            }

            // Unique cache key for each page, search and filter
            const cacheKey = `categories:${params.toString()}`;

            // Check cache first
            const cachedData = getCategoryCache(cacheKey);

            if (cachedData) {
                setCategoriesData(cachedData.categories);
                setPagination(cachedData.pagination);
                setError("");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError("");

                const response = await api.get(
                    `/admin/categories?${params.toString()}`
                );

                const paginator = response.data;
                const categories = paginator?.data || [];

                const formattedCategories = categories.map((category) => ({
                    id: category.id,
                    name: category.name,
                    parent: category.parent?.name || "Root Category",
                    products: category.products_count || 0,
                    subcategories: category.children?.length || 0,
                    image: category.image,
                    createdAt: category.created_at
                        ? new Date(category.created_at).toLocaleDateString(
                            "en-GB",
                            {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                            }
                        )
                        : "N/A",
                    status: category.status,
                }));

                const formattedPagination = {
                    currentPage: paginator.current_page,
                    totalPages: paginator.last_page,
                    total: paginator.total,
                    from: paginator.from,
                    to: paginator.to,
                };

                if (active) {
                    setCategoriesData(formattedCategories);
                    setPagination(formattedPagination);

                    // Save response in cache
                    setCategoryCache(cacheKey, {
                        categories: formattedCategories,
                        pagination: formattedPagination,
                    });
                }
            } catch (error) {
                if (active) {
                    setError(error.message || "Failed to load categories.");
                    setCategoriesData([]);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchCategories();

        return () => {
            active = false;
        };
    }, [currentPage, appliedSearch, filterValue, refreshKey]);


    // Summary calculations
    const activeCount = categoriesData.filter(
        (item) => item.status
    ).length;

    const inactiveCount = categoriesData.length - activeCount;

    const totalProducts = categoriesData.reduce(
        (total, item) => total + item.products,
        0
    );

    // Filter handler
    const handleFilterChange = (value) => {
        setFilterValue(value);
    };

    const handleDelete = async () => {
        if (!selectedCategory) return;

        try {
            setDeleting(true);

            await api.delete(`/admin/categories/${selectedCategory.id}`);

            toast.success("Category deleted successfully!");

            setSelectedCategory(null);
            clearCategoryCache();
            setRefreshKey((prev) => prev + 1);
        } catch (error) {
            toast.error(error.message || "Failed to delete category.");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Categories
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your product categories and subcategories.
                    </p>
                </div>

                <Link
                    href="/admin/categories/create"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-black"
                >
                    <FontAwesomeIcon icon={faPlus} />
                    Add Category
                </Link>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <SummaryCard
                    title="Total Categories"
                    value={pagination.total}
                    icon={faLayerGroup}
                    iconBg="bg-blue-50"
                    iconColor="text-blue-600"
                />

                <SummaryCard
                    title="Active Categories"
                    value={activeCount}
                    icon={faCircleCheck}
                    iconBg="bg-green-50"
                    iconColor="text-green-600"
                />

                <SummaryCard
                    title="Inactive Categories"
                    value={inactiveCount}
                    icon={faCircleXmark}
                    iconBg="bg-red-50"
                    iconColor="text-red-600"
                />

                <SummaryCard
                    title="Total Products"
                    value={totalProducts}
                    icon={faBoxOpen}
                    iconBg="bg-purple-50"
                    iconColor="text-purple-600"
                />

            </div>

            {/* Error State */}
            {!loading && error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                    <p className="text-sm font-medium text-red-600">
                        {error}
                    </p>
                </div>
            )}

            {/* Reusable DataTable */}
            {!error && (
                <DataTable
                    columns={categoryColumns(setSelectedCategory)}
                    data={categoriesData}
                    rowKey="id"

                    search={search}
                    onSearchChange={setSearch}
                    searchPlaceholder="Search categories..."

                    filter={{
                        options: [
                            { label: "All Status", value: "all" },
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                        ],
                    }}
                    filterValue={filterValue}
                    onFilterChange={handleFilterChange}

                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    total={pagination.total}
                    from={pagination.from}
                    to={pagination.to}
                    onPageChange={setCurrentPage}

                    loading={loading}
                    itemLabel="categories"
                    emptyTitle="No categories found"
                    emptyDescription="Try changing your search or filter."
                    emptyIcon={faLayerGroup}
                />
            )}
            {selectedCategory &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/40 p-4"
                        onClick={() => !deleting && setSelectedCategory(null)}
                    >
                        <div
                            className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div
                                className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4"
                                onClick={() => !deleting && setSelectedCategory(null)}
                            >
                                <div
                                    className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                                        <FontAwesomeIcon icon={faTrash} className="text-lg" />
                                    </div>

                                    <h2 className="mt-4 text-lg font-bold text-gray-900">
                                        Delete Category?
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                        Are you sure you want to delete{" "}
                                        <span className="font-semibold text-gray-800">
                                            {selectedCategory.name}
                                        </span>
                                        ? This action cannot be undone.
                                    </p>

                                    <div className="mt-6 flex justify-end gap-3">
                                        <button
                                            type="button"
                                            disabled={deleting}
                                            onClick={() => setSelectedCategory(null)}
                                            className="h-10 rounded-lg border border-gray-200 px-4 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="button"
                                            disabled={deleting}
                                            onClick={handleDelete}
                                            className="h-10 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {deleting ? "Deleting..." : "Yes, Delete"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default CategoryTable;
