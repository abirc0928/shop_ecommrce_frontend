
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPlus,
    faTimes,
} from "@fortawesome/free-solid-svg-icons";

const ProductImageUpload = ({
    value = [],
    onChange,
    errors = {},
    existingCount = 0,
}) => {
    const [imageError, setImageError] = useState("");

    // Total existing + new images
    const totalImages = existingCount + value.length;

    // Remaining upload slots
    const remainingSlots = 5 - totalImages;

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files || []);

        if (!files.length) return;

        const availableSlots = 5 - existingCount - value.length;
        const selectedFiles = files.slice(0, availableSlots);

        if (files.length > availableSlots) {
            setImageError("You can upload a maximum of 5 images.");
        } else {
            setImageError("");
        }

        onChange([...value, ...selectedFiles]);

        e.target.value = "";
    };

    const handleRemoveImage = (index) => {
        onChange(value.filter((_, i) => i !== index));
        setImageError("");
    };

    return (
        <div className="space-y-5">

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">

                {value.map((image, index) => (
                    <div
                        key={`${image.name}-${index}`}
                        className="relative overflow-hidden rounded-xl border border-gray-200"
                    >
                        <img
                            src={URL.createObjectURL(image)}
                            alt={`Product image ${index + 1}`}
                            className="h-36 w-full object-cover"
                        />

                        <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600"
                            aria-label="Remove image"
                        >
                            <FontAwesomeIcon icon={faTimes} />
                        </button>

                        {existingCount === 0 && index === 0 && (
                            <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                                Primary
                            </span>
                        )}
                    </div>
                ))}

                {/* Show Add Image only when slots are available */}
                {remainingSlots > 0 && (
                    <label className="flex h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-center transition hover:border-gray-400 hover:bg-gray-100">

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handleImageChange}
                            className="hidden"
                        />

                        <FontAwesomeIcon
                            icon={faPlus}
                            className="text-2xl text-gray-400"
                        />

                        <span className="mt-2 text-sm font-semibold text-gray-700">
                            {totalImages === 0 ? "Add Image" : "Add More"}
                        </span>

                        <span className="mt-1 text-xs text-gray-400">
                            {remainingSlots} remaining
                        </span>
                    </label>
                )}

            </div>

            {imageError && (
                <p className="text-xs text-red-500">
                    {imageError}
                </p>
            )}

            {errors?.images?.[0] && (
                <p className="text-xs text-red-500">
                    {errors.images[0]}
                </p>
            )}

        </div>
    );
};

export default ProductImageUpload;
