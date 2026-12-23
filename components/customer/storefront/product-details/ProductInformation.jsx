
"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faStar,
    faMinus,
    faPlus,
    faShoppingCart,
    faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const ProductInformation = ({ product }) => {
    const router = useRouter();

    const variants = product?.variants || [];

    const colors = useMemo(() => {
        return [
            ...new Set(
                variants.map((variant) => variant.color).filter(Boolean)
            ),
        ];
    }, [variants]);

    const sizes = useMemo(() => {
        return [
            ...new Set(
                variants.map((variant) => variant.size).filter(Boolean)
            ),
        ];
    }, [variants]);

    const [selectedColor, setSelectedColor] = useState(colors[0] || "");
    const [selectedSize, setSelectedSize] = useState(sizes[0] || "");
    const [quantity, setQuantity] = useState(1);
    const [isAddingToCart, setIsAddingToCart] = useState(false);

    // Find selected variant.
    const selectedVariant = variants.find((variant) => {
        return (
            (variant.color || "") === selectedColor &&
            (variant.size || "") === selectedSize
        );
    }) || variants.find(
        (variant) => !variant.color && !variant.size
    );

    // Price information.
    const originalPrice = selectedVariant
        ? Number(selectedVariant.price)
        : 0;

    const currentPrice = selectedVariant
        ? Number(
            selectedVariant.discounted_price ?? selectedVariant.price
        )
        : 0;

    const hasDiscount =
        selectedVariant?.has_discount === true ||
        Number(selectedVariant?.discount_amount) > 0;

    const discountLabel =
        product.discount_type === "percentage"
            ? `${Number(product.discount_value)}% OFF`
            : `৳${Number(product.discount_value).toLocaleString("en-BD")} OFF`;

    const availableStock = Number(selectedVariant?.stock || 0);

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-BD", {
            style: "currency",
            currency: "BDT",
            maximumFractionDigits: 0,
        }).format(price);
    };

    // Add product to cart.
    const handleAddToCart = async () => {
        if (isAddingToCart) return;

        if (!selectedVariant) {
            toast.error("Please select a valid product variation.");
            return;
        }

        if (availableStock <= 0) {
            toast.error("This product is out of stock.");
            return;
        }

        if (quantity > availableStock) {
            toast.error(`Only ${availableStock} items are available.`);
            return;
        }

        try {
            setIsAddingToCart(true);

            const response = await fetch("/api/cart/items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    product_variant_id: selectedVariant.id,
                    quantity,
                }),
            });

            const result = await response.json().catch(() => null);

            // Customer authentication check.
            if (response.status === 401) {
                const currentUrl =
                    window.location.pathname + window.location.search;

                router.push(
                    `/login?redirect=${encodeURIComponent(currentUrl)}`
                );

                return;
            }

            if (!response.ok || !result?.status) {
                const validationMessage = result?.errors
                    ? Object.values(result.errors).flat()[0]
                    : null;

                throw new Error(
                    validationMessage ||
                    result?.message ||
                    "Unable to add product to cart."
                );
            }

            toast.success("Product added to cart successfully.");

            // Notify other components about cart changes.
            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            toast.error(
                error.message || "Something went wrong."
            );
        } finally {
            setIsAddingToCart(false);
        }
    };

    return (
        <div className="space-y-5">

            {/* Product Name */}
            <h1 className="text-3xl font-extrabold uppercase leading-tight tracking-tight md:text-4xl">
                {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
                <div className="flex gap-1 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <FontAwesomeIcon key={star} icon={faStar} />
                    ))}
                </div>

                <span className="text-sm text-gray-600">
                    4.5/5{" "}
                    <span className="text-gray-400">
                        (120 Reviews)
                    </span>
                </span>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-center gap-3">

                <span className="text-3xl font-bold">
                    {selectedVariant
                        ? formatPrice(currentPrice)
                        : "Price unavailable"}
                </span>

                {hasDiscount && (
                    <>
                        <span className="text-xl text-gray-400 line-through">
                            {formatPrice(originalPrice)}
                        </span>

                        <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-500">
                            {discountLabel}
                        </span>
                    </>
                )}

            </div>

            {/* Description */}
            <p className="text-sm leading-7 text-gray-500">
                {product.description ||
                    "No product description available."}
            </p>

            <hr />

            {/* Color Selection */}
            {colors.length > 0 && (
                <div>
                    <h3 className="mb-3 font-medium text-gray-600">
                        Select Colors
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {colors.map((color) => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => {
                                    setSelectedColor(color);
                                    setSelectedSize("");
                                    setQuantity(1);
                                }}
                                className={`rounded-full border px-5 py-2 text-sm ${selectedColor === color
                                        ? "border-black bg-black text-white"
                                        : "border-gray-300 text-gray-700"
                                    }`}
                            >
                                {color}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Size Selection */}
            {sizes.length > 0 && (
                <div>
                    <h3 className="mb-3 font-medium text-gray-600">
                        Choose Size
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {sizes.map((size) => (
                            <button
                                key={size}
                                type="button"
                                onClick={() => {
                                    setSelectedSize(size);
                                    setQuantity(1);
                                }}
                                className={`rounded-full px-6 py-3 text-sm ${selectedSize === size
                                        ? "bg-black text-white"
                                        : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <hr />

            {/* Quantity & Add To Cart */}
            <div className="flex flex-col gap-3 sm:flex-row">

                {/* Quantity */}
                <div className="flex items-center justify-between rounded-full bg-gray-100 px-5 py-3 sm:w-36">

                    <button
                        type="button"
                        onClick={() => {
                            setQuantity((prev) =>
                                Math.max(1, prev - 1)
                            );
                        }}
                        disabled={quantity <= 1 || isAddingToCart}
                    >
                        <FontAwesomeIcon icon={faMinus} />
                    </button>

                    <span className="font-semibold">
                        {quantity}
                    </span>

                    <button
                        type="button"
                        onClick={() => {
                            setQuantity((prev) =>
                                Math.min(availableStock, prev + 1)
                            );
                        }}
                        disabled={
                            quantity >= availableStock ||
                            isAddingToCart
                        }
                    >
                        <FontAwesomeIcon icon={faPlus} />
                    </button>

                </div>

                {/* Add To Cart */}
                <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={
                        !selectedVariant ||
                        availableStock <= 0 ||
                        isAddingToCart
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                    <FontAwesomeIcon
                        icon={
                            isAddingToCart
                                ? faSpinner
                                : faShoppingCart
                        }
                        spin={isAddingToCart}
                    />

                    {isAddingToCart
                        ? "Adding..."
                        : availableStock > 0
                            ? "Add to Cart"
                            : "Out of Stock"}
                </button>

            </div>

            {/* Available Stock */}
            {selectedVariant && (
                availableStock === 0 ? (
                    <p className="text-sm text-red-500">
                        Out Of Stock
                    </p>
                ) : (
                    <p className="text-sm text-gray-500">
                        {availableStock} items available
                    </p>
                )
            )}

        </div>
    );
};

export default ProductInformation;
