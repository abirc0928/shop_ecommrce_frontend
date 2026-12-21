
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import ProductForm from "@/components/admin/products/ProductForm";

const CreateProductPage = () => {
    const router = useRouter();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [error, setError] = useState("");
    const [validationErrors, setValidationErrors] = useState({});

    // Fetch categories for category dropdown
    useEffect(() => {
        let active = true;

        const fetchCategories = async () => {
            try {
                const response = await fetch(
                    "/api/admin/categories?per_page=100",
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

                if (active) {
                    setCategories(result.data?.data || []);
                }
            } catch (error) {
                if (active) {
                    setError(
                        error.message || "Failed to load categories."
                    );
                }
            } finally {
                if (active) {
                    setPageLoading(false);
                }
            }
        };

        fetchCategories();

        return () => {
            active = false;
        };
    }, []);

    // Submit product
    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            setValidationErrors({});

            const data = new FormData();

            data.append("name", formData.name);
            data.append("slug", formData.slug);
            data.append("category_id", formData.category_id);
            data.append("description", formData.description);
            data.append("status", formData.status ? "1" : "0");
            data.append("discount_type", formData.discount_type || "");
            data.append("discount_value", formData.discount_value || "");

            // Append product variants
            formData.variants.forEach((variant, index) => {
                data.append(
                    `variants[${index}][size]`,
                    variant.size || ""
                );

                data.append(
                    `variants[${index}][color]`,
                    variant.color || ""
                );

                data.append(
                    `variants[${index}][sku]`,
                    variant.sku
                );

                data.append(
                    `variants[${index}][price]`,
                    variant.price
                );

                data.append(
                    `variants[${index}][stock]`,
                    variant.stock
                );
            });

            // Append product images
            formData.images.forEach((image, index) => {
                data.append(`images[${index}]`, image);
            });

            const response = await fetch("/api/admin/products", {
                method: "POST",
                body: data,
            });

            const result = await response.json();

            if (!response.ok) {
                const error = new Error(
                    result.message || "Failed to create product."
                );

                error.errors = result.errors || null;

                throw error;
            }

            toast.success("Product created successfully!");

            router.push("/admin/products");

        } catch (error) {
            if (error.errors) {
                setValidationErrors(error.errors);
                toast.error("Please fix the highlighted fields.");
            } else {
                toast.error(
                    error.message || "Failed to create product."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-sm text-gray-500">
                    Loading categories...
                </p>
            </div>
        );
    }

    return (
        <div className="px-10 py-8">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Add Product
                </h1>

                <p className="mt-1 mb-5 text-sm text-gray-500">
                    Create a new product for your store.
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4">
                    <p className="text-sm text-red-600">
                        {error}
                    </p>
                </div>
            )}

            {/* Product Form */}
            <ProductForm
                categories={categories}
                onSubmit={handleSubmit}
                loading={loading}
                errors={validationErrors}
            />

        </div>
    );
};

export default CreateProductPage;
