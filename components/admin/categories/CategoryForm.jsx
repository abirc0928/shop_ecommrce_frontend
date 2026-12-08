
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLayerGroup,
    faInfoCircle,
} from "@fortawesome/free-solid-svg-icons";

import FormInput from "@/components/admin/common/forms/FormInput";
import FormSelect from "@/components/admin/common/forms/FormSelect";
import FormTextarea from "@/components/admin/common/forms/FormTextarea";
import FormImageUpload from "@/components/admin/common/forms/FormImageUpload";
import FormActions from "@/components/admin/common/forms/FormActions";

const CategoryForm = ({
    initialData = null,
    categories = [],
    onSubmit,
    loading = false,
    errors = {},
}) => {
    console.log("Initial image:", initialData?.image);
    const isEdit = Boolean(initialData);

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        slug: initialData?.slug || "",
        parent_id: initialData?.parent_id
            ? String(initialData.parent_id)
            : "",
        description: initialData?.description || "",
        image: initialData?.image || null,
        remove_image: false,
        status: initialData?.status ?? true,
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

        onSubmit(formData);
    };

    const categoryOptions = categories
        .filter((category) => category.id !== initialData?.id)
        .map((category) => ({
            value: String(category.id),
            label: category.name,
        }));

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            {/* Basic Information */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <FontAwesomeIcon icon={faLayerGroup} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Basic Information
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Enter your category details.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">

                    <FormInput
                        label="Category Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter category name"
                        required
                    />
                    <FormInput
                        label="Slug"
                        name="slug"
                        value={formData.slug}
                        onChange={handleChange}
                        placeholder="e.g. electronics"
                        required
                        error={errors?.slug?.[0]}
                    />

                    <FormSelect
                        label="Parent Category"
                        name="parent_id"
                        value={formData.parent_id}
                        onChange={handleChange}
                        placeholder="Root Category"
                        options={categoryOptions}
                    />

                    <FormSelect
                        label="Status"
                        name="status"
                        value={String(formData.status)}
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                status: e.target.value === "true",
                            }))
                        }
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
                            placeholder="Write category description..."
                            rows={4}
                        />
                    </div>

                </div>
            </div>

            {/* Category Image */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                        <FontAwesomeIcon icon={faInfoCircle} />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-gray-900">
                            Category Image
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Upload an image for this category.
                        </p>
                    </div>
                </div>

                <div className="p-5">
                    <FormImageUpload
                        label="Category Image"
                        value={formData.image}
                        onChange={(file) =>
                            setFormData((prev) => ({
                                ...prev,
                                image: file,
                                remove_image: file ? false : true,
                            }))
                        }
                    />
                </div>
            </div>

            {/* Form Actions */}
            <div className="">
                <FormActions
                    cancelHref="/admin/categories"
                    submitLabel={
                        isEdit ? "Update Category" : "Create Category"
                    }
                    loading={loading}
                />
            </div>

        </form>
    );
};

export default CategoryForm;
