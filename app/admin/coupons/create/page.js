"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import CouponForm from "@/components/admin/coupons/CouponForm";

const CreateCouponPage = () => {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleSubmit = async (formData) => {
        setLoading(true);
        setErrors({});

        try {
            const response = await fetch("/api/admin/coupons", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result.status) {
                if (response.status === 422 && result.errors) {
                    setErrors(result.errors);
                    return;
                }

                throw new Error(
                    result.message || "Failed to create coupon."
                );
            }

            toast.success("Coupon created successfully!");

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

    return (
        <div className="space-y-6">
            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Create Coupon
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Create a new discount coupon for your customers.
                </p>
            </div>

            {/* Coupon Form */}
            <CouponForm
                onSubmit={handleSubmit}
                loading={loading}
                errors={errors}
            />
        </div>
    );
};

export default CreateCouponPage;