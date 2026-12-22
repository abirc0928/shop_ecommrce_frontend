
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faShoppingBag,
    faArrowLeft,
    faSpinner,
    faTrash,
    faMinus,
    faPlus,
} from "@fortawesome/free-solid-svg-icons";
import CartSkeleton from "@/components/customer/storefront/CartSkeleton";


const API_ORIGIN = process.env.NEXT_PUBLIC_API_URL?.replace(
    /\/api\/v1\/?$/,
    ""
);

const CartPage = () => {
    const router = useRouter();

    const [cartItems, setCartItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [updatingItemId, setUpdatingItemId] = useState(null);
    const [removingItemId, setRemovingItemId] = useState(null);

    // Fetch cart items
    const fetchCart = useCallback(async (signal) => {
        try {
            setIsLoading(true);
            setError("");

            const response = await fetch("/api/cart/items", {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
                cache: "no-store",
                signal,
            });

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to load cart."
                );
            }

            setCartItems(result.data?.items || []);

        } catch (error) {
            if (error.name !== "AbortError") {
                setError(error.message || "Something went wrong.");
            }
        } finally {
            if (!signal.aborted) {
                setIsLoading(false);
            }
        }
    }, [router]);

    // Initial cart fetch
    useEffect(() => {
        const controller = new AbortController();

        fetchCart(controller.signal);

        return () => controller.abort();
    }, [fetchCart]);

    // Update quantity
    const updateQuantity = async (itemId, quantity) => {
        if (quantity < 1) return;

        try {
            setUpdatingItemId(itemId);
            setError("");

            const response = await fetch(
                `/api/cart/items/${itemId}`,
                {
                    method: "PATCH",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ quantity }),
                }
            );

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to update quantity."
                );
            }

            setCartItems((prevItems) =>
                prevItems.map((item) =>
                    item.id === itemId
                        ? result.data
                        : item
                )
            );

            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setError(error.message || "Failed to update quantity.");
        } finally {
            setUpdatingItemId(null);
        }
    };

    // Remove cart item
    const removeItem = async (itemId) => {
        try {
            setRemovingItemId(itemId);
            setError("");

            const response = await fetch(
                `/api/cart/items/${itemId}`,
                {
                    method: "DELETE",
                    headers: {
                        Accept: "application/json",
                    },
                }
            );

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to remove item."
                );
            }

            setCartItems((prevItems) =>
                prevItems.filter((item) => item.id !== itemId)
            );

            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setError(error.message || "Failed to remove item.");
        } finally {
            setRemovingItemId(null);
        }
    };

    // Calculate discounted price
    const getDiscountedPrice = (variant, product) => {
        const originalPrice = Number(variant?.price || 0);
        const discountValue = Number(product?.discount_value || 0);

        if (!product?.discount_type || discountValue <= 0) {
            return originalPrice;
        }

        let discountAmount = 0;

        if (product.discount_type === "percentage") {
            discountAmount =
                (originalPrice * discountValue) / 100;
        } else if (product.discount_type === "fixed") {
            discountAmount = discountValue;
        }

        return Math.max(0, originalPrice - discountAmount);
    };

    // Calculate subtotal
    const subtotal = cartItems.reduce((total, item) => {
        const variant = item.product_variant;
        const product = variant?.product;

        const price = getDiscountedPrice(variant, product);

        return total + price * Number(item.quantity || 0);
    }, 0);

    // Calculate total items
    const totalItems = cartItems.reduce(
        (total, item) =>
            total + Number(item.quantity || 0),
        0
    );

    // Format currency
    const formatPrice = (price) => {
        return `৳${Number(price).toLocaleString("en-BD", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    // Product image URL
    const getImageUrl = (image) => {
        if (!image) {
            return "/images/product-placeholder.png";
        }

        if (image.startsWith("http")) {
            return image;
        }

        return `${API_ORIGIN}/storage/${image.replace(/^\/+/, "")}`;
    };

    // Loading
    if (isLoading) {
        return <CartSkeleton />;
    }

    // Error
    if (error && cartItems.length === 0) {
        return (
            <main className="mx-auto max-w-[1240px] px-4 py-20 text-center">
                <p className="text-red-500">{error}</p>

                <button
                    onClick={() => {
                        const controller = new AbortController();
                        fetchCart(controller.signal);
                    }}
                    className="mt-5 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white"
                >
                    Try Again
                </button>
            </main>
        );
    }

    // Empty Cart
    if (cartItems.length === 0) {
        return (
            <main className="mx-auto flex min-h-[65vh] max-w-[1240px] flex-col items-center justify-center px-4 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
                    <FontAwesomeIcon
                        icon={faShoppingBag}
                        className="text-4xl text-gray-400"
                    />
                </div>

                <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
                    Your Cart is Empty
                </h1>

                <p className="mt-3 max-w-md text-sm text-gray-500">
                    Looks like you haven't added anything to your cart yet.
                    Explore our collection and find something you love.
                </p>

                <Link
                    href="/products"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Continue Shopping
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 lg:px-8">

            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
                <Link href="/" className="hover:text-black">
                    Home
                </Link>

                <span>/</span>

                <span className="font-medium text-gray-900">
                    Your Cart
                </span>
            </div>

            {/* Page Heading */}
            <h1 className="mb-8 text-3xl font-extrabold uppercase tracking-tight text-gray-900 sm:text-4xl">
                Your Cart
            </h1>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_400px]">

                {/* Cart Items */}
                <section className="rounded-2xl border border-gray-200 p-4 sm:p-6">

                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-gray-900">
                            Shopping Items
                        </h2>

                        <span className="text-sm text-gray-500">
                            {totalItems} items
                        </span>
                    </div>

                    {/* API Error */}
                    {error && (
                        <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <div className="divide-y divide-gray-200">

                        {cartItems.map((item) => {
                            const variant = item.product_variant;
                            const product = variant?.product;

                            if (!product || !variant) return null;

                            const originalPrice = Number(variant.price);

                            const currentPrice = getDiscountedPrice(
                                variant,
                                product
                            );

                            const hasDiscount =
                                currentPrice < originalPrice;

                            const primaryImage =
                                product.images?.find(
                                    (image) => image.is_primary
                                ) || product.images?.[0];

                            const isUpdating =
                                updatingItemId === item.id;

                            const isRemoving =
                                removingItemId === item.id;

                            return (
                                <div
                                    key={item.id}
                                    className="flex gap-4 py-5 first:pt-0 last:pb-0 sm:gap-6"
                                >

                                    {/* Product Image */}
                                    <Link
                                        href={`/products/${product.slug}`}
                                        className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-36 sm:w-32"
                                    >
                                        <img
                                            src={getImageUrl(primaryImage?.image)}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </Link>

                                    {/* Product Information */}
                                    <div className="flex min-w-0 flex-1 flex-col justify-between">

                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <Link
                                                    href={`/products/${product.slug}`}
                                                    className="line-clamp-2 font-bold text-gray-900 hover:text-gray-600 sm:text-lg"
                                                >
                                                    {product.name}
                                                </Link>

                                                {/* Remove Button */}
                                                <button
                                                    type="button"
                                                    onClick={() => removeItem(item.id)}
                                                    disabled={isRemoving || isUpdating}
                                                    title="Remove item"
                                                    aria-label="Remove product"
                                                    className="shrink-0 text-red-500 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    {isRemoving ? (
                                                        <FontAwesomeIcon
                                                            icon={faSpinner}
                                                            spin
                                                        />
                                                    ) : (
                                                        <FontAwesomeIcon icon={faTrash} />
                                                    )}
                                                </button>
                                            </div>

                                            {variant.size && (
                                                <p className="mt-2 text-sm text-gray-500">
                                                    Size:{" "}
                                                    <span className="font-medium text-gray-900">
                                                        {variant.size}
                                                    </span>
                                                </p>
                                            )}

                                            {variant.color && (
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Color:{" "}
                                                    <span className="font-medium text-gray-900">
                                                        {variant.color}
                                                    </span>
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">

                                            {/* Price */}
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="text-lg font-bold text-gray-900">
                                                        {formatPrice(currentPrice)}
                                                    </span>

                                                    {hasDiscount && (
                                                        <span className="text-sm text-gray-400 line-through">
                                                            {formatPrice(originalPrice)}
                                                        </span>
                                                    )}
                                                </div>

                                                <span className="mt-1 block text-xs text-gray-500">
                                                    Total:{" "}
                                                    {formatPrice(
                                                        currentPrice * item.quantity
                                                    )}
                                                </span>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-3 rounded-full bg-gray-100 px-3 py-2">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    disabled={
                                                        item.quantity <= 1 ||
                                                        isUpdating ||
                                                        isRemoving
                                                    }
                                                    aria-label="Decrease quantity"
                                                    className="text-gray-700 transition hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                                                >
                                                    <FontAwesomeIcon icon={faMinus} />
                                                </button>

                                                <span className="min-w-5 text-center text-sm font-semibold text-gray-900">
                                                    {isUpdating ? (
                                                        <FontAwesomeIcon
                                                            icon={faSpinner}
                                                            spin
                                                        />
                                                    ) : (
                                                        item.quantity
                                                    )}
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    disabled={
                                                        isUpdating ||
                                                        isRemoving
                                                    }
                                                    aria-label="Increase quantity"
                                                    className="text-gray-700 transition hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                                                >
                                                    <FontAwesomeIcon icon={faPlus} />
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                    </div>

                    {/* Continue Shopping */}
                    <div className="mt-6 border-t border-gray-200 pt-5">
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-black"
                        >
                            <FontAwesomeIcon icon={faArrowLeft} />
                            Continue Shopping
                        </Link>
                    </div>
                </section>

                {/* Order Summary */}
                <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">

                    <h2 className="mb-6 text-xl font-bold text-gray-900">
                        Order Summary
                    </h2>

                    <div className="space-y-4">

                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                                Subtotal ({totalItems} items)
                            </span>

                            <span className="font-semibold text-gray-900">
                                {formatPrice(subtotal)}
                            </span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                                Delivery Fee
                            </span>

                            <span className="font-semibold text-gray-900">
                                ৳15.00
                            </span>
                        </div>

                        <div className="border-t border-gray-200 pt-4">
                            <div className="flex items-center justify-between">
                                <span className="font-semibold text-gray-900">
                                    Total
                                </span>

                                <span className="text-xl font-bold text-gray-900">
                                    {formatPrice(subtotal + 15)}
                                </span>
                            </div>
                        </div>

                    </div>

                    <button
                        type="button"
                        disabled
                        className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-full bg-gray-400 px-6 py-4 text-sm font-semibold text-white"
                    >
                        Go to Checkout
                        <span>→</span>
                    </button>

                    <p className="mt-4 text-center text-xs text-gray-400">
                        Checkout functionality will be connected next.
                    </p>

                </aside>
            </div>
        </main>
    );
};

export default CartPage;
