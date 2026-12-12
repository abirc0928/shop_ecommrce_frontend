import ProductTable from "@/components/admin/products/ProductTable";
import { fetchProducts } from "@/lib/product-cache";

export default async function CategoriesPage() {
    let initialProducts = [];
    let initialPagination = {
        currentPage: 1,
        totalPages: 1,
        total: 0,
        from: 0,
        to: 0,
    };
    let initialError = "";

    try {
        const response = await fetchProducts("?page=1&per_page=5");

        const paginator = response.data;

        initialProducts = (paginator?.data || []).map((category) => ({
            id: category.id,
            name: category.name,
            parent: category.parent?.name || "Root Category",
            products: category.products_count || 0,
            subcategories: category.children?.length || 0,
            image: category.image,
            createdAt: category.created_at
                ? new Date(category.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                })
                : "N/A",
            status: category.status,
        }));

        initialPagination = {
            currentPage: paginator.current_page,
            totalPages: paginator.last_page,
            total: paginator.total,
            from: paginator.from,
            to: paginator.to,
        };
    } catch (error) {
        initialError = error.message || "Failed to load categories.";
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <ProductTable
                initialProducts={initialProducts}
                initialPagination={initialPagination}
                initialError={initialError}
            />
        </div>
    );
}




// route

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { serverApi } from "@/lib/server-api";
import { fetchProducts } from "@/lib/product-cache";

export async function GET(request) {
    try {
        const { search } = new URL(request.url);

        const result = await fetchProducts(search);

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Unable to load categories.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}

export async function POST(request) {
    try {
        const formData = await request.formData();

        const result = await serverApi("/admin/products", {
            method: "POST",
            body: formData,
        });

        revalidateTag("admin-categories");

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to create category.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}


// coloumn


import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLayerGroup,
    faPen,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";

const ProductColumns = (onDelete) => [
    {
        key: "name",
        label: "Product Name",
        render: (product) => (
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                    <FontAwesomeIcon icon={faLayerGroup} />
                </div>
                <span className="text-sm font-semibold text-gray-800">
                    {product.name}
                </span>
            </div>
        ),
    },
    {
        key: "slug",
        label: "Slug",
        cellClassName: "text-sm text-gray-500",
    },
    {
        key: "description",
        label: "Description",
        cellClassName: "text-sm font-medium text-gray-700",
    },
    {
        key: "image",
        label: "Image",
        render: (category) => (
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                {category.image ? (
                    <img
                        src={`${process.env.NEXT_PUBLIC_API_URL.replace("/api/v1", "")}/storage/${category.image}`}
                        alt={category.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <FontAwesomeIcon
                        icon={faLayerGroup}
                        className="text-gray-400"
                    />
                )}
            </div>
        ),
    },
    {
        key: "createdAt",
        label: "Created Date",
        cellClassName: "whitespace-nowrap text-sm text-gray-500",
    },
    {
        key: "status",
        label: "Status",
        render: (category) => (
            <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    category.status
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                }`}
            >
                {category.status ? "Active" : "Inactive"}
            </span>
        ),
    },
    {
        key: "actions",
        label: "Actions",
        headerClassName: "text-center",
        cellClassName: "text-center",
        render: (category) => (
            <div className="flex items-center justify-center gap-2">
                <Link
                    href={`/admin/categories/${category.id}/edit`}
                    title="Edit Category"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-sm text-blue-600 transition hover:bg-blue-100"
                >
                    <FontAwesomeIcon icon={faPen} />
                </Link>

                <button
                    type="button"
                    disabled={
                        category.products > 0 ||
                        category.subcategories > 0
                    }
                    onClick={() => onDelete(category)}
                    title={
                        category.products > 0 ||
                        category.subcategories > 0
                            ? "Category has products or subcategories"
                            : "Delete Category"
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-sm text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <FontAwesomeIcon icon={faTrash} />
                </button>
            </div>
        ),
    },
];

export default ProductColumns;


// table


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

import { createPortal } from "react-dom";
import { toast } from "react-toastify";

import DataTable from "@/components/admin/common/DataTable";
import SummaryCard from "@/components/admin/common/SummaryCard";
import ProductColumns from "@/components/admin/products/ProductColumns";

const ProductTable = ({
    initialCategories = [],
    initialPagination,
    initialError = "",
}) => {
    const [categoriesData, setCategoriesData] = useState(initialCategories);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(initialError);
    const [pagination, setPagination] = useState(initialPagination);

    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [filterValue, setFilterValue] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [deleting, setDeleting] = useState(false);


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

    // Fetch categories through Next.js API
    useEffect(() => {
        let active = true;

        const fetchProducts = async () => {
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

            const query = params.toString();

            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `/api/admin/products?${query}`,
                    {
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to load categories."
                    );
                }

                const paginator = result.data;

                const formattedCategories = (paginator?.data || []).map(
                    (category) => ({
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
                    })
                );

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
                }
            } catch (error) {
                if (active) {
                    setError(
                        error.message || "Failed to load categories."
                    );
                    setCategoriesData([]);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            active = false;
        };
    }, [currentPage, appliedSearch, filterValue, initialError]);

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

    // Delete handler

    const handleDelete = async () => {
        if (!selectedCategory) return;

        try {
            setDeleting(true);

            const response = await fetch(
                `/api/admin/categories/${selectedCategory.id}`,
                {
                    method: "DELETE",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to delete category."
                );
            }

            toast.success("Category deleted successfully!");

            setSelectedCategory(null);

            // Refresh category list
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

            const refreshResponse = await fetch(
                `/api/admin/categories?${params.toString()}`,
                {
                    cache: "no-store",
                }
            );

            const refreshResult = await refreshResponse.json();

            if (!refreshResponse.ok) {
                throw new Error(
                    refreshResult.message || "Failed to refresh categories."
                );
            }

            const paginator = refreshResult.data;

            // If the current page becomes empty, go to the previous page
            if (
                paginator.data.length === 0 &&
                currentPage > 1
            ) {
                setCurrentPage((previousPage) => previousPage - 1);
                return;
            }

            const formattedCategories = (paginator.data || []).map(
                (category) => ({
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
                })
            );

            setCategoriesData(formattedCategories);

            setPagination({
                currentPage: paginator.current_page,
                totalPages: paginator.last_page,
                total: paginator.total,
                from: paginator.from,
                to: paginator.to,
            });

        } catch (error) {
            toast.error(
                error.message || "Failed to delete category."
            );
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
                    value={pagination?.total || 0}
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

            {/* Data Table */}
            {!error && (
                <DataTable
                    columns={ProductColumns(setSelectedCategory)}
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

                    currentPage={pagination?.currentPage || 1}
                    totalPages={pagination?.totalPages || 1}
                    total={pagination?.total || 0}
                    from={pagination?.from || 0}
                    to={pagination?.to || 0}
                    onPageChange={setCurrentPage}

                    loading={loading}
                    itemLabel="categories"
                    emptyTitle="No categories found"
                    emptyDescription="Try changing your search or filter."
                    emptyIcon={faLayerGroup}
                />
            )}

            {/* Delete Confirmation Modal */}
            {selectedCategory &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/40 p-4"
                        onClick={() =>
                            !deleting && setSelectedCategory(null)
                        }
                    >
                        <div
                            className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                                <FontAwesomeIcon
                                    icon={faTrash}
                                    className="text-lg"
                                />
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
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default ProductTable;


// product-ceash

import "server-only";

import { cookies } from "next/headers";
import { unstable_cache } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const getCachedProducts = unstable_cache(
    async (token, search) => {
        const response = await fetch(
            `${BASE_URL}/admin/products${search}`,
            {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        const result = await response.json();

        if (!response.ok) {
            const error = new Error(
                result.message || "Failed to load Product."
            );

            error.status = response.status;

            throw error;
        }

        return result;
    },
    ["admin-products"],
    {
        revalidate: 60,
        tags: ["admin-products"],
    }
);

export async function fetchProducts(search) {
    const token = cookies().get("auth_token")?.value;

    if (!token) {
        const error = new Error("Unauthenticated.");
        error.status = 401;
        throw error;
    }

    return getCachedProducts(token, search);
}
