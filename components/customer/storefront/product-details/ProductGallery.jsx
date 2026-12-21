
"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "");

const ProductGallery = ({ product }) => {
    const images = product?.images || [];

    const primaryImage =
        images.find((image) => Number(image.is_primary) === 1) ||
        images[0] ||
        null;

    const [selectedImage, setSelectedImage] = useState(primaryImage);

    useEffect(() => {
        setSelectedImage(primaryImage);
    }, [product?.id]);

    const getImageUrl = (image) => {
        return `${API_BASE_URL}/storage/${image.image}`;
    };

    return (
        <div className="flex flex-col-reverse gap-4 md:flex-row">

            {/* Thumbnail Images */}
            {images.length > 0 && (
                <div className="flex gap-3 overflow-x-auto md:w-1/4 md:flex-col">
                    {images.map((image) => (
                        <button
                            key={image.id}
                            type="button"
                            onClick={() => setSelectedImage(image)}
                            className={`aspect-square w-20 shrink-0 overflow-hidden rounded-xl border-2 md:w-full ${
                                selectedImage?.id === image.id
                                    ? "border-black"
                                    : "border-gray-200"
                            }`}
                        >
                            <img
                                src={getImageUrl(image)}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Main Image */}
            <div className="flex aspect-square flex-1 items-center justify-center overflow-hidden rounded-2xl bg-gray-100">

                {selectedImage ? (
                    <img
                        src={getImageUrl(selectedImage)}
                        alt={product.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <FontAwesomeIcon
                        icon={faImage}
                        className="text-6xl text-gray-400"
                    />
                )}

            </div>
        </div>
    );
};

export default ProductGallery;
