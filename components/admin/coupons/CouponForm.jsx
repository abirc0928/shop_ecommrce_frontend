
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTicket,
    faPercent,
    faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

import FormInput from "@/components/admin/common/forms/FormInput";
import FormSelect from "@/components/admin/common/forms/FormSelect";
import FormActions from "@/components/admin/common/forms/FormActions";

const CouponForm = ({
    initialData = null,
    onSubmit,
    loading = false,
    errors = {},
}) => {
    const isEdit = Boolean(initialData);

    const [formData, setFormData] = useState({
        code: initialData?.code || "",
        discount_type: initialData?.discount_type || "percentage",
        discount_value: initialData?.discount_value ?? "",
        minimum_order_amount: initialData?.minimum_order_amount ?? 0,
        maximum_discount: initialData?.maximum_discount ?? "",
        usage_limit: initialData?.usage_limit ?? "",
        per_user_limit: initialData?.per_user_limit ?? "",
        starts_at: initialData?.starts_at
            ? initialData.starts_at.slice(0, 16)
            : "",
        expires_at: initialData?.expires_at
            ? initialData.expires_at.slice(0, 16)
            : "",
        status: Number(initialData?.status ?? 1),
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            code: formData.code.trim().toUpperCase(),
            discount_type: formData.discount_type,
            discount_value: Number(formData.discount_value),
            minimum_order_amount: Number(
                formData.minimum_order_amount || 0
            ),
            maximum_discount:
                formData.discount_type === "percentage" &&
                formData.maximum_discount !== ""
                    ? Number(formData.maximum_discount)
                    : null,
            usage_limit:
                formData.usage_limit !== ""
                    ? Number(formData.usage_limit)
                    : null,
            per_user_limit:
                formData.per_user_limit !== ""
                    ? Number(formData.per_user_limit)
                    : null,
            starts_at: formData.starts_at || null,
            expires_at: formData.expires_at || null,
            status: Number(formData.status),
        };

        onSubmit(payload);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Information */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <FontAwesomeIcon icon={faTicket} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Basic Information
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Enter coupon code and discount details.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">

                    <FormInput
                        label="Coupon Code"
                        name="code"
                        value={formData.code}
                        onChange={handleChange}
                        placeholder="e.g. SUMMER20"
                        required
                        error={errors?.code?.[0]}
                    />

                    <FormSelect
                        label="Discount Type"
                        name="discount_type"
                        value={formData.discount_type}
                        onChange={handleChange}
                        options={[
                            { label: "Percentage (%)", value: "percentage" },
                            { label: "Fixed Amount (৳)", value: "fixed" },
                        ]}
                    />

                    <FormInput
                        label="Discount Value"
                        name="discount_value"
                        type="number"
                        value={formData.discount_value}
                        onChange={handleChange}
                        placeholder="Enter discount value"
                        required
                        error={errors?.discount_value?.[0]}
                    />

                    <FormInput
                        label="Minimum Order Amount (৳)"
                        name="minimum_order_amount"
                        type="number"
                        value={formData.minimum_order_amount}
                        onChange={handleChange}
                        placeholder="0"
                        error={errors?.minimum_order_amount?.[0]}
                    />

                    {formData.discount_type === "percentage" && (
                        <FormInput
                            label="Maximum Discount (৳)"
                            name="maximum_discount"
                            type="number"
                            value={formData.maximum_discount}
                            onChange={handleChange}
                            placeholder="Enter maximum discount"
                            error={errors?.maximum_discount?.[0]}
                        />
                    )}

                    <FormSelect
                        label="Status"
                        name="status"
                        value={String(formData.status)}
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                status: Number(e.target.value),
                            }))
                        }
                        options={[
                            { label: "Active", value: "1" },
                            { label: "Inactive", value: "0" },
                        ]}
                    />

                </div>
            </div>

            {/* Usage Limits */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                        <FontAwesomeIcon icon={faPercent} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Usage Limits
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Control how many times customers can use this coupon.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">

                    <FormInput
                        label="Total Usage Limit"
                        name="usage_limit"
                        type="number"
                        value={formData.usage_limit}
                        onChange={handleChange}
                        placeholder="Unlimited"
                        error={errors?.usage_limit?.[0]}
                    />

                    <FormInput
                        label="Per User Limit"
                        name="per_user_limit"
                        type="number"
                        value={formData.per_user_limit}
                        onChange={handleChange}
                        placeholder="Unlimited"
                        error={errors?.per_user_limit?.[0]}
                    />

                </div>
            </div>

            {/* Validity Period */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                        <FontAwesomeIcon icon={faCalendarDays} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Validity Period
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Set when this coupon becomes valid and expires.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">

                    <FormInput
                        label="Start Date"
                        name="starts_at"
                        type="datetime-local"
                        value={formData.starts_at}
                        onChange={handleChange}
                        error={errors?.starts_at?.[0]}
                    />

                    <FormInput
                        label="Expiry Date"
                        name="expires_at"
                        type="datetime-local"
                        value={formData.expires_at}
                        onChange={handleChange}
                        error={errors?.expires_at?.[0]}
                    />

                </div>
            </div>

            {/* Form Actions */}
            <FormActions
                cancelHref="/admin/coupons"
                submitLabel={isEdit ? "Update Coupon" : "Create Coupon"}
                loading={loading}
            />

        </form>
    );
};

export default CouponForm;
