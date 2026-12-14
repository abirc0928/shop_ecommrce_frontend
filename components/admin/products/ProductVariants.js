
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPlus,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";

import FormInput from "@/components/admin/common/forms/FormInput";

const ProductVariants = ({
    value = [],
    onChange,
    errors = {},
}) => {
    const addVariant = () => {
        onChange([
            ...value,
            {
                size: "",
                color: "",
                sku: "",
                price: "",
                stock: "",
            },
        ]);
    };

    const removeVariant = (index) => {
        if (value.length === 1) return;

        onChange(value.filter((_, i) => i !== index));
    };

    const handleChange = (index, field, fieldValue) => {
        const updatedVariants = value.map((variant, i) =>
            i === index
                ? { ...variant, [field]: fieldValue }
                : variant
        );

        onChange(updatedVariants);
    };

    return (
        <div className="space-y-4">

            {value.map((variant, index) => (
                <div
                    key={index}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                >
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-sm font-bold text-gray-800">
                            Variant {index + 1}
                        </h3>

                        <button
                            type="button"
                            onClick={() => removeVariant(index)}
                            disabled={value.length === 1}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">

                        {[
                            {
                                name: "size",
                                label: "Size",
                                placeholder: "e.g. M",
                            },
                            {
                                name: "color",
                                label: "Color",
                                placeholder: "e.g. Black",
                            },
                            {
                                name: "sku",
                                label: "SKU",
                                placeholder: "Enter SKU",
                                required: true,
                            },
                            {
                                name: "price",
                                label: "Price (BDT)",
                                placeholder: "0.00",
                                type: "number",
                                required: true,
                            },
                            {
                                name: "stock",
                                label: "Stock",
                                placeholder: "0",
                                type: "number",
                                required: true,
                            },
                        ].map((field) => (
                            <div key={field.name}>
                                <FormInput
                                    label={field.label}
                                    name={field.name}
                                    type={field.type || "text"}
                                    value={variant[field.name]}
                                    onChange={(e) =>
                                        handleChange(
                                            index,
                                            field.name,
                                            e.target.value
                                        )
                                    }
                                    placeholder={field.placeholder}
                                    required={field.required}
                                    min={
                                        field.type === "number"
                                            ? 0
                                            : undefined
                                    }
                                    step={
                                        field.name === "price"
                                            ? "0.01"
                                            : undefined
                                    }
                                    error={
                                        errors?.[
                                            `variants.${index}.${field.name}`
                                        ]?.[0]
                                    }
                                />
                            </div>
                        ))}

                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={addVariant}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
                <FontAwesomeIcon icon={faPlus} />
                Add Variant
            </button>

        </div>
    );
};

export default ProductVariants;
