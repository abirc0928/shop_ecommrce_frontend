
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import ProductForm from "@/components/admin/products/ProductForm";

const EditProductPage = () => {
    const { slug } = useParams();
    const router = useRouter();

    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [validationErrors, setValidationErrors] = useState({});

    // Fetch Product and Categories
    useEffect(() => {
        const fetchData = async () => {
            try {
                setPageLoading(true);

                const [productResponse, categoryResponse] =
                    await Promise.all([
                        fetch(
                            `/api/admin/products/${encodeURIComponent(slug)}`
                        ),
                        fetch("/api/admin/categories?per_page=100"),
                    ]);

                const productResult = await productResponse.json();
                const categoryResult = await categoryResponse.json();

                if (!productResponse.ok) {
                    throw new Error(
                        productResult.message || "Failed to load product."
                    );
                }

                if (!categoryResponse.ok) {
                    throw new Error(
                        categoryResult.message || "Failed to load categories."
                    );
                }

                setProduct(productResult.data);
                setCategories(categoryResult.data?.data || []);
            } catch (error) {
                setError(error.message);
            } finally {
                setPageLoading(false);
            }
        };

        if (slug) {
            fetchData();
        }
    }, [slug]);

    // Update Product
    // Update Product
    const handleSubmit = async (formData) => {
        setLoading(true);
        setValidationErrors({});


        try {
            const data = new FormData();

            // Basic Product Information
            data.append("name", formData.name);
            data.append("slug", formData.slug);
            data.append("category_id", formData.category_id || "");
            data.append("description", formData.description || "");
            data.append("status", formData.status ? "1" : "0");
            data.append("discount_type", formData.discount_type || "");
            data.append("discount_value", formData.discount_value || "");

            // Append Variants
            formData.variants.forEach((variant, index) => {
                if (variant.id) {
                    data.append(`variants[${index}][id]`, variant.id);
                }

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

            // Append Existing Image IDs as JSON
            data.append(
                "existing_image_ids",
                JSON.stringify(
                    formData.existingImages.map((image) => image.id)
                )
            );

            // Append Only Newly Selected Images
            formData.images
                .filter((image) => image instanceof File)
                .forEach((image, index) => {
                    data.append(`images[${index}]`, image);
                });

            // Laravel Method Spoofing
            data.append("_method", "PUT");

            const response = await fetch(
                `/api/admin/products/${encodeURIComponent(slug)}`,
                {
                    method: "POST",
                    body: data,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                if (response.status === 422 && result.errors) {
                    setValidationErrors(result.errors);
                    toast.error("Please fix the highlighted fields.");
                    return;
                }

                throw new Error(
                    result.message || "Failed to update product."
                );
            }

            toast.success(
                result.message || "Product updated successfully!"
            );

            router.push("/admin/products");
            router.refresh();

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="flex min-h-60 items-center justify-center">
                <p className="text-sm text-gray-500">
                    Loading product...
                </p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="rounded-lg border border-red-200 bg-red-50 p-5">
                <p className="text-sm text-red-600">
                    {error || "Product not found."}
                </p>
            </div>
        );
    }

    return (
        <div className="px-10 py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Edit Product
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Update product information, variants and images.
                </p>
            </div>

            <ProductForm
                initialData={product}
                categories={categories}
                onSubmit={handleSubmit}
                loading={loading}
                errors={validationErrors}
            />
        </div>
    );
};

export default EditProductPage;
