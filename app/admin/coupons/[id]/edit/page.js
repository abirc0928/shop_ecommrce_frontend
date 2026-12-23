
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

import CouponForm from "@/components/admin/coupons/CouponForm";

const EditCouponPage = () => {
    const params = useParams();
    const router = useRouter();

    const couponId = params.id;

    const [coupon, setCoupon] = useState(null);
    const [pageLoading, setPageLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    // Fetch Coupon Details
    useEffect(() => {
        const fetchCoupon = async () => {
            try {
                const response = await fetch(
                    `/api/admin/coupons/${couponId}`
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Failed to load coupon."
                    );
                }

                setCoupon(result.data);
            } catch (error) {
                toast.error(
                    error.message || "Something went wrong."
                );
            } finally {
                setPageLoading(false);
            }
        };

        if (couponId) {
            fetchCoupon();
        }
    }, [couponId]);

    // Update Coupon
    const handleSubmit = async (formData) => {
        setLoading(true);
        setErrors({});

        try {
            const response = await fetch(
                `/api/admin/coupons/${couponId}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                if (response.status === 422 && result.errors) {
                    setErrors(result.errors);
                    return;
                }

                throw new Error(
                    result.message || "Failed to update coupon."
                );
            }

            toast.success("Coupon updated successfully!");

            router.push("/admin/coupons");
            router.refresh();
        } catch (error) {
            toast.error(
                error.message || "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            </div>
        );
    }

    if (!coupon) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                    Coupon not found
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    The requested coupon could not be loaded.
                </p>

                <button
                    type="button"
                    onClick={() => router.push("/admin/coupons")}
                    className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Back to Coupons
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Edit Coupon
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Update the details of coupon {coupon.code}.
                </p>
            </div>

            {/* Coupon Form */}
            <CouponForm
                initialData={coupon}
                onSubmit={handleSubmit}
                loading={loading}
                errors={errors}
            />

        </div>
    );
};

export default EditCouponPage;
