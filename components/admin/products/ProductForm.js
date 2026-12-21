
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faInfoCircle,
    faImages,
    faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";

import FormInput from "@/components/admin/common/forms/FormInput";
import FormSelect from "@/components/admin/common/forms/FormSelect";
import FormTextarea from "@/components/admin/common/forms/FormTextarea";
import FormActions from "@/components/admin/common/forms/FormActions";

import ProductImageUpload from "@/components/admin/products/ProductImageUpload";
import ProductVariants from "@/components/admin/products/ProductVariants";

const ProductForm = ({
    initialData = null,
    categories = [],
    onSubmit,
    loading = false,
    errors = {},
}) => {
    const isEdit = Boolean(initialData);

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        slug: initialData?.slug || "",
        category_id: initialData?.category_id
            ? String(initialData.category_id)
            : "",
        description: initialData?.description || "",
        discount_type: initialData?.discount_type || "",
        discount_value:
            initialData?.discount_value != null
                ? String(initialData.discount_value)
                : "",
        status: Boolean(initialData?.status ?? true),

        // New uploaded images
        images: [],

        // Existing images from database
        existingImages: initialData?.images || [],

        variants: initialData?.variants?.map((variant) => ({
            id: variant.id,
            size: variant.size || "",
            color: variant.color || "",
            sku: variant.sku || "",
            price: String(variant.price ?? ""),
            stock: String(variant.stock ?? ""),
        })) || [
                {
                    size: "",
                    color: "",
                    sku: "",
                    price: "",
                    stock: "",
                },
            ],
    });

    // Handle basic input changes

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,

            // Clear discount value when discount type changes
            ...(name === "discount_type" && {
                discount_value: "",
            }),
        }));
    };
    // Handle status change
    const handleStatusChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            status: e.target.value === "true",
        }));
    };

    // Handle existing image removal
    const handleRemoveExistingImage = (imageId) => {
        setFormData((prev) => ({
            ...prev,
            existingImages: prev.existingImages.filter(
                (image) => image.id !== imageId
            ),
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit(formData);
    };

    const categoryOptions = categories.map((category) => ({
        value: String(category.id),
        label: category.name,
    }));

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Information */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <FontAwesomeIcon icon={faInfoCircle} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Basic Information
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Enter your product details.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">

                    <FormInput
                        label="Product Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        required
                        error={errors?.name?.[0]}
                    />

                    <FormInput
                        label="Slug"
                        name="slug"
                        value={formData.slug}
                        onChange={handleChange}
                        placeholder="e.g. cotton-t-shirt"
                        required
                        error={errors?.slug?.[0]}
                    />

                    <FormSelect
                        label="Category"
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleChange}
                        placeholder="Select category"
                        options={categoryOptions}
                        error={errors?.category_id?.[0]}
                    />

                    <FormSelect
                        label="Status"
                        name="status"
                        value={String(formData.status)}
                        onChange={handleStatusChange}
                        options={[
                            { label: "Active", value: "true" },
                            { label: "Inactive", value: "false" },
                        ]}
                    />

                    <div className="md:col-span-2">
                        <FormTextarea
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write product description..."
                            rows={4}
                            error={errors?.description?.[0]}
                        />
                    </div>

                    {/* Discount Type */}
                    <FormSelect
                        label="Discount Type"
                        name="discount_type"
                        value={formData.discount_type}
                        onChange={handleChange}
                        placeholder="Select discount type"
                        options={[
                            { label: "Percentage (%)", value: "percentage" },
                            { label: "Fixed Amount (৳)", value: "fixed" },
                        ]}
                        error={errors?.discount_type?.[0]}
                    />

                    <FormInput
                        label={
                            formData.discount_type === "percentage"
                                ? "Discount Percentage (%)"
                                : "Discount Amount (৳)"
                        }
                        name="discount_value"
                        inputType="number"
                        value={formData.discount_value}
                        onChange={handleChange}
                        placeholder={
                            formData.discount_type === "percentage"
                                ? "Enter percentage (e.g. 20)"
                                : "Enter amount (e.g. 200)"
                        }
                        error={errors?.discount_value?.[0]}
                    />
                </div>
            </div>

            {/* Product Images */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                        <FontAwesomeIcon icon={faImages} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Product Images
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Upload up to 5 product images.
                        </p>
                    </div>
                </div>

                <div className="space-y-5 p-5">

                    {/* Existing Images */}
                    {formData.existingImages.length > 0 && (
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-gray-700">
                                Existing Images
                            </h3>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                                {formData.existingImages.map((image, index) => (
                                    <div
                                        key={image.id}
                                        className="relative overflow-hidden rounded-lg border border-gray-200"
                                    >
                                        <img
                                            src={
                                                image.image.startsWith("http")
                                                    ? image.image
                                                    : `${process.env.NEXT_PUBLIC_API_URL.replace("/api/v1", "")}/storage/${image.image}`
                                            }
                                            alt={`Product image ${index + 1}`}
                                            className="h-36 w-full object-cover"
                                        />


                                        {image.is_primary ? (
                                            <span className="absolute left-2 top-2 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
                                                Primary
                                            </span>
                                        ) : <span className="absolute left-2 top-2 rounded-full bg-gray-700 px-3 py-1 text-xs font-semibold text-white">
                                            Secoundary
                                        </span>}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveExistingImage(image.id)
                                            }
                                            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
                                            aria-label="Remove image"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* New Images */}
                    <div>
                        {isEdit && (
                            <h3 className="mb-3 text-sm font-semibold text-gray-700">
                                Upload New Images
                            </h3>
                        )}

                        <ProductImageUpload
                            value={formData.images}
                            existingCount={formData.existingImages.length}
                            onChange={(images) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    images,
                                }))
                            }
                            errors={errors}
                        />
                    </div>

                </div>
            </div>

            {/* Product Variants */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                        <FontAwesomeIcon icon={faLayerGroup} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Product Variants
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Manage size, color, SKU, price and stock.
                        </p>
                    </div>
                </div>

                <div className="p-5">
                    <ProductVariants
                        value={formData.variants}
                        onChange={(variants) =>
                            setFormData((prev) => ({
                                ...prev,
                                variants,
                            }))
                        }
                        errors={errors}
                    />
                </div>
            </div>

            {/* Form Actions */}
            <FormActions
                cancelHref="/admin/products"
                submitLabel={
                    isEdit ? "Update Product" : "Create Product"
                }
                loading={loading}
            />

        </form>
    );
};

export default ProductForm;
