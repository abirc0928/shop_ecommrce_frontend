
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { api } from "@/lib/api";
import CategoryForm from "@/components/admin/categories/CategoryForm";
import { clearCategoryCache } from "@/lib/categoryCache";

const EditCategoryPage = () => {
    const params = useParams();
    const id = params.id;
    const router = useRouter();

    const [category, setCategory] = useState(null);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [validationErrors, setValidationErrors] = useState({});
    const [pageError, setPageError] = useState("");

    useEffect(() => {
        let active = true;

        const fetchData = async () => {
            try {
                const [categoryResponse, categoriesResponse] =
                    await Promise.all([
                        api.get(`/admin/categories/${id}`),
                        api.get("/admin/categories?per_page=100"),
                    ]);

                if (!active) return;

                const categoryData = categoryResponse.data;

                setCategory({
                    ...categoryData,
                    image: categoryData.image
                        ? `${process.env.NEXT_PUBLIC_API_URL.replace("/api/v1", "")}/storage/${categoryData.image}`
                        : null,
                });

                setCategories(categoriesResponse.data?.data || []);
            } catch (error) {
                if (active) {
                    setPageError(
                        error.message || "Failed to load category."
                    );
                }
            } finally {
                if (active) {
                    setPageLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            active = false;
        };
    }, [id]);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            setValidationErrors({});

            const data = new FormData();

            data.append("_method", "PUT");
            data.append("name", formData.name);
            data.append("slug", formData.slug);
            data.append("parent_id", formData.parent_id);
            data.append("description", formData.description);
            data.append("status", formData.status ? "1" : "0");
            data.append("remove_image", formData.remove_image ? "1" : "0");
            if (formData.image instanceof File) {
                data.append("image", formData.image);
            }

            await api.post(`/admin/categories/${id}`, data);
            clearCategoryCache();
            toast.success("Category updated successfully!");
            router.push("/admin/categories");
        } catch (error) {
            if (error.errors) {
                setValidationErrors(error.errors);
                toast.error("Please fix the highlighted fields.");
            } else {
                toast.error(
                    error.message || "Failed to update category."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="flex min-h-60 items-center justify-center">
                <p className="text-sm font-medium text-gray-500">
                    Loading category...
                </p>
            </div>
        );
    }

    if (pageError || !category) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                <p className="text-sm font-medium text-red-600">
                    {pageError || "Category not found."}
                </p>
            </div>
        );
    }

    return (
        <div className="px-10 py-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Edit Category
                </h1>
                <p className="mt-1 mb-5 text-sm text-gray-500">
                    Update the information of your category.
                </p>
            </div>

            <CategoryForm
                initialData={category}
                categories={categories}
                onSubmit={handleSubmit}
                loading={loading}
                errors={validationErrors}
            />
        </div>
    );
};

export default EditCategoryPage;
