
"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCloudArrowUp,
    faImage,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";

const FormImageUpload = ({
    label = "Upload Image",
    value,
    onChange,
    error = "",
}) => {
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            onChange(file);
        }
    };

    const handleRemove = () => {
        onChange(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const previewUrl = value
        ? typeof value === "string"
            ? value
            : URL.createObjectURL(value)
        : null;

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </label>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/jpg,image/webp"
                onChange={handleFileChange}
                className="hidden"
            />

            {previewUrl ? (
                <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                    <img
                        src={previewUrl}
                        alt="Category preview"
                        className="h-full w-full object-cover"
                    />

                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-500 shadow transition hover:bg-red-50"
                        title="Remove image"
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex h-44 w-full max-w-sm flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-center transition hover:border-gray-400 hover:bg-gray-100"
                >
                    <FontAwesomeIcon
                        icon={faCloudArrowUp}
                        className="mb-3 text-2xl text-gray-400"
                    />

                    <span className="text-sm font-semibold text-gray-700">
                        Click to upload image
                    </span>

                    <span className="mt-1 text-xs text-gray-400">
                        PNG, JPG, JPEG or WEBP (Max 2MB)
                    </span>
                </button>
            )}

            {error && (
                <p className="mt-2 text-xs text-red-500">{error}</p>
            )}
        </div>
    );
};

export default FormImageUpload;
