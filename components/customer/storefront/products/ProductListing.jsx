
"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faSliders,
    faChevronRight,
    faSearch,
    faTimes,
} from "@fortawesome/free-solid-svg-icons";

import ProductFilters from "./ProductFilters";
import ProductSort from "./ProductSort";
import ProductGrid from "./ProductGrid";
import ProductLoadMore from "./ProductLoadMore";
import MobileFilterDrawer from "./MobileFilterDrawer";

const ProductListing = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    // Search
    const [search, setSearch] = useState("");
    const isInitialSearch = useRef(true);

    // Filters
    const [filters, setFilters] = useState({
        search: "",
        category_id: "",
        min_price: "",
        max_price: "",
        sort: "latest",
    });

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    // Loading states
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    // Mobile filter drawer
    const [showMobileFilters, setShowMobileFilters] =
        useState(false);

    // Error
    const [error, setError] = useState("");

    // Fetch categories
    const fetchCategories = async () => {
        try {
            const response = await fetch("/api/public/categories");

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to load categories."
                );
            }

            setCategories(result.data || []);
        } catch (error) {
            console.error("Category Fetch Error:", error);
        }
    };

    // Fetch products
    const fetchProducts = async (
        page = 1,
        activeFilters = filters,
        append = false
    ) => {
        try {
            if (append) {
                setIsLoadingMore(true);
            } else {
                setIsLoading(true);
                setProducts([]);
            }

            setError("");

            const params = new URLSearchParams({
                page: String(page),
                per_page: "9",
                sort: activeFilters.sort || "latest",
            });

            // Search
            if (activeFilters.search?.trim()) {
                params.set("search", activeFilters.search.trim());
            }

            // Category filter
            if (activeFilters.category_id !== "") {
                params.set("category_id", activeFilters.category_id);
            }

            // Minimum price
            if (activeFilters.min_price !== "") {
                params.set("min_price", activeFilters.min_price);
            }

            // Maximum price
            if (activeFilters.max_price !== "") {
                params.set("max_price", activeFilters.max_price);
            }

            const response = await fetch(
                `/api/public/products?${params.toString()}`
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to load products."
                );
            }

            const newProducts = result.data || [];

            setProducts((previousProducts) =>
                append
                    ? [...previousProducts, ...newProducts]
                    : newProducts
            );

            setCurrentPage(result.meta?.current_page || page);
            setLastPage(result.meta?.last_page || 1);

        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
            setIsLoadingMore(false);
        }
    };

    // Initial loading
    useEffect(() => {
        fetchCategories();
        fetchProducts(1, filters);
    }, []);

    // Debounced search
    useEffect(() => {
        // Skip initial render
        if (isInitialSearch.current) {
            isInitialSearch.current = false;
            return;
        }

        const timer = setTimeout(() => {
            const updatedFilters = {
                ...filters,
                search: search.trim(),
            };

            setFilters(updatedFilters);
            fetchProducts(1, updatedFilters);
        }, 500);

        // Clear previous timer
        return () => clearTimeout(timer);

    }, [search]);

    // Apply category and price filters
    const handleApplyFilters = (newFilters) => {
        const updatedFilters = {
            ...filters,
            ...newFilters,
        };

        setFilters(updatedFilters);
        fetchProducts(1, updatedFilters);
    };

    // Change sorting
    const handleSortChange = (sortValue) => {
        const updatedFilters = {
            ...filters,
            sort: sortValue,
        };

        setFilters(updatedFilters);
        fetchProducts(1, updatedFilters);
    };

    // Clear search
    const handleClearSearch = () => {
        setSearch("");
    };

    // Load next page
    const handleLoadMore = () => {
        if (currentPage < lastPage && !isLoadingMore && !isLoading) {
            fetchProducts(
                currentPage + 1,
                filters,
                true
            );
        }
    };

    return (
        <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">

            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
                <span>Home</span>

                <FontAwesomeIcon
                    icon={faChevronRight}
                    className="text-[10px]"
                />

                <span className="font-medium text-gray-900">
                    Products
                </span>
            </div>

            <div className="flex gap-8">

                {/* Desktop Filters */}
                <aside className="hidden w-[260px] shrink-0 lg:block">
                    <ProductFilters
                        categories={categories}
                        onApplyFilters={handleApplyFilters}
                    />
                </aside>

                {/* Product Content */}
                <div className="min-w-0 flex-1">

                    {/* Heading and Controls */}
                    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                        {/* Heading and Search */}
                        <div className="min-w-0 flex-1">

                            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                Products
                            </h1>

                            {!isLoading && (
                                <p className="mt-1 text-sm text-gray-500">
                                    {products.length} products displayed
                                </p>
                            )}

                            {/* Search Field */}
                            <div className="mt-4 flex h-12 max-w-md items-center overflow-hidden rounded-full border border-gray-200 bg-gray-50">

                                <FontAwesomeIcon
                                    icon={faSearch}
                                    className="ml-4 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    placeholder="Search products..."
                                    className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"
                                />

                                {search && (
                                    <button
                                        type="button"
                                        onClick={handleClearSearch}
                                        className="px-4 text-gray-400 transition hover:text-black"
                                        aria-label="Clear search"
                                    >
                                        <FontAwesomeIcon
                                            icon={faTimes}
                                        />
                                    </button>
                                )}

                            </div>
                        </div>

                        {/* Mobile Filter and Sorting */}
                        <div className="flex items-center gap-3">

                            {/* Mobile Filter Button */}
                            <button
                                type="button"
                                onClick={() =>
                                    setShowMobileFilters(true)
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0EEED] lg:hidden"
                                aria-label="Open filters"
                            >
                                <FontAwesomeIcon icon={faSliders} />
                            </button>

                            {/* Sorting */}
                            <ProductSort
                                value={filters.sort}
                                onChange={handleSortChange}
                            />

                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                            {error}

                            <button
                                type="button"
                                onClick={() =>
                                    fetchProducts(1, filters)
                                }
                                className="ml-2 font-semibold underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Product Grid */}
                    <ProductGrid
                        products={products}
                        isLoading={isLoading}
                    />

                    {/* Load More */}
                    {!isLoading && !error && (
                        <ProductLoadMore
                            currentPage={currentPage}
                            lastPage={lastPage}
                            isLoading={isLoadingMore}
                            onLoadMore={handleLoadMore}
                        />
                    )}

                </div>
            </div>

            {/* Mobile Filter Drawer */}
            <MobileFilterDrawer
                isOpen={showMobileFilters}
                onClose={() => setShowMobileFilters(false)}
                onApplyFilters={handleApplyFilters}
                categories={categories}
            />

        </section>
    );
};

export default ProductListing;
