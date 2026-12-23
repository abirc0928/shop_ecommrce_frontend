
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTicket,
    faPlus,
    faTrash,
    faCircleCheck,
    faCircleXmark,
    faClock,
} from "@fortawesome/free-solid-svg-icons";

import { createPortal } from "react-dom";
import { toast } from "react-toastify";

import DataTable from "@/components/admin/common/DataTable";
import SummaryCard from "@/components/admin/common/SummaryCard";
import CouponColumns from "@/components/admin/coupons/CouponColumns";

// Format coupon data.
const formatCoupons = (coupons) => {
    return coupons.map((coupon) => ({
        id: coupon.id,
        code: coupon.code,
        discountType: coupon.discount_type,
        discountValue: Number(coupon.discount_value),
        minimumOrderAmount: Number(coupon.minimum_order_amount || 0),
        maximumDiscount:
            coupon.maximum_discount !== null
                ? Number(coupon.maximum_discount)
                : null,
        usageLimit: coupon.usage_limit,
        perUserLimit: coupon.per_user_limit,
        startsAt: coupon.starts_at,
        expiresAt: coupon.expires_at,
        status: Number(coupon.status),
        createdAt: coupon.created_at,
    }));
};

// Build API query parameters.
const buildCouponParams = (page, search, filterValue) => {
    const params = new URLSearchParams({
        page: String(page),
        per_page: "5",
    });

    if (search) {
        params.set("search", search);
    }

    if (filterValue !== "all") {
        params.set(
            "status",
            filterValue === "active"
                ? "1"
                : filterValue === "inactive"
                    ? "0"
                    : "2"
        );
    }

    return params;
};

const CouponTable = ({
    initialCoupons = [],
    initialPagination,
    initialError = "",
}) => {
    const [couponsData, setCouponsData] = useState(
        () => formatCoupons(initialCoupons)
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(initialError);
    const [pagination, setPagination] = useState(initialPagination);

    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [filterValue, setFilterValue] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const [selectedCoupon, setSelectedCoupon] = useState(null);
    const [deleting, setDeleting] = useState(false);

    // Search debounce.
    useEffect(() => {
        const timer = setTimeout(() => {
            setAppliedSearch(search.trim());
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    // Reset page when search or filter changes.
    useEffect(() => {
        setCurrentPage(1);
    }, [appliedSearch, filterValue]);

    // Fetch coupons.
    useEffect(() => {
        let active = true;

        const fetchCoupons = async () => {
            const params = buildCouponParams(
                currentPage,
                appliedSearch,
                filterValue
            );

            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `/api/admin/coupons?${params.toString()}`,
                    { cache: "no-store" }
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Failed to load coupons."
                    );
                }

                const coupons = result.data || [];
                const paginator = result.meta || {};

                if (active) {
                    setCouponsData(formatCoupons(coupons));

                    setPagination({
                        currentPage: paginator.current_page || 1,
                        totalPages: paginator.last_page || 1,
                        total: paginator.total || 0,
                        from: paginator.from || 0,
                        to: paginator.to || 0,
                    });
                }
            } catch (error) {
                if (active) {
                    setError(
                        error.message || "Failed to load coupons."
                    );
                    setCouponsData([]);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchCoupons();

        return () => {
            active = false;
        };
    }, [currentPage, appliedSearch, filterValue]);

    // Summary calculations.
    const activeCount = couponsData.filter(
        (coupon) => coupon.status === 1
    ).length;

    const inactiveCount = couponsData.filter(
        (coupon) => coupon.status === 0
    ).length;

    const expiredCount = couponsData.filter(
        (coupon) => coupon.status === 2
    ).length;

    // Filter handler.
    const handleFilterChange = (value) => {
        setFilterValue(value);
    };

    // Delete coupon.
    const handleDelete = async () => {
        if (!selectedCoupon) return;

        try {
            setDeleting(true);

            const response = await fetch(
                `/api/admin/coupons/${selectedCoupon.id}`,
                {
                    method: "DELETE",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to delete coupon."
                );
            }

            toast.success("Coupon deleted successfully!");

            setSelectedCoupon(null);

            // Refresh coupon list.
            const params = buildCouponParams(
                currentPage,
                appliedSearch,
                filterValue
            );

            const refreshResponse = await fetch(
                `/api/admin/coupons?${params.toString()}`,
                { cache: "no-store" }
            );

            const refreshResult = await refreshResponse.json();

            if (!refreshResponse.ok || !refreshResult.status) {
                throw new Error(
                    refreshResult.message ||
                    "Failed to refresh coupons."
                );
            }

            const coupons = refreshResult.data || [];
            const paginator = refreshResult.meta || {};

            // If current page becomes empty, go to previous page.
            if (coupons.length === 0 && currentPage > 1) {
                setCurrentPage((previousPage) => previousPage - 1);
                return;
            }

            setCouponsData(formatCoupons(coupons));

            setPagination({
                currentPage: paginator.current_page || 1,
                totalPages: paginator.last_page || 1,
                total: paginator.total || 0,
                from: paginator.from || 0,
                to: paginator.to || 0,
            });

        } catch (error) {
            toast.error(
                error.message || "Failed to delete coupon."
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
                        Coupons
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your discount coupons and promotional offers.
                    </p>
                </div>

                <Link
                    href="/admin/coupons/create"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-black"
                >
                    <FontAwesomeIcon icon={faPlus} />
                    Add Coupon
                </Link>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <SummaryCard
                    title="Total Coupons"
                    value={pagination?.total || 0}
                    icon={faTicket}
                    iconBg="bg-blue-50"
                    iconColor="text-blue-600"
                />

                <SummaryCard
                    title="Active Coupons"
                    value={activeCount}
                    icon={faCircleCheck}
                    iconBg="bg-green-50"
                    iconColor="text-green-600"
                />

                <SummaryCard
                    title="Inactive Coupons"
                    value={inactiveCount}
                    icon={faCircleXmark}
                    iconBg="bg-red-50"
                    iconColor="text-red-600"
                />

                <SummaryCard
                    title="Expired Coupons"
                    value={expiredCount}
                    icon={faClock}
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
                    columns={CouponColumns(setSelectedCoupon)}
                    data={couponsData}
                    rowKey="id"

                    search={search}
                    onSearchChange={setSearch}
                    searchPlaceholder="Search coupons..."

                    filter={{
                        options: [
                            { label: "All Status", value: "all" },
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                            { label: "Expired", value: "expired" },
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
                    itemLabel="coupons"
                    emptyTitle="No coupons found"
                    emptyDescription="Try changing your search or filter."
                    emptyIcon={faTicket}
                />
            )}

            {/* Delete Confirmation Modal */}
            {selectedCoupon &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/40 p-4"
                        onClick={() =>
                            !deleting && setSelectedCoupon(null)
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
                                Delete Coupon?
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-gray-800">
                                    {selectedCoupon.code}
                                </span>
                                ? This action cannot be undone.
                            </p>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={deleting}
                                    onClick={() =>
                                        setSelectedCoupon(null)
                                    }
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
                                    {deleting
                                        ? "Deleting..."
                                        : "Yes, Delete"}
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default CouponTable;
