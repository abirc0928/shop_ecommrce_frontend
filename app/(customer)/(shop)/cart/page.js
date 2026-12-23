
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faShoppingBag,
    faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";

import CartSkeleton from "@/components/customer/storefront/cart/CartSkeleton";
import CartItems from "@/components/customer/storefront/cart/CartItems";
import CartSummary from "@/components/customer/storefront/cart/CartSummary";

const API_ORIGIN = process.env.NEXT_PUBLIC_API_URL?.replace(
    /\/api\/v1\/?$/,
    ""
);

const CartPage = () => {
    const router = useRouter();

    // Cart states.
    const [cartItems, setCartItems] = useState([]);

    const [summary, setSummary] = useState({
        subtotal: 0,
        coupon_discount: 0,
        delivery_fee: 0,
        total: 0,
    });

    const [coupon, setCoupon] = useState(null);
    const [couponCode, setCouponCode] = useState("");
    const [couponError, setCouponError] = useState("");

    // Loading states.
    const [isLoading, setIsLoading] = useState(true);
    const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
    const [isRemovingCoupon, setIsRemovingCoupon] = useState(false);

    const [updatingItemId, setUpdatingItemId] = useState(null);
    const [removingItemId, setRemovingItemId] = useState(null);

    const [error, setError] = useState("");

    // Fetch cart data.
    const fetchCart = useCallback(async (signal, showLoading = false) => {
        try {
            if (showLoading) {
                setIsLoading(true);
            }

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

            const result = await response.json().catch(() => null);

            if (!response.ok || !result?.status) {
                throw new Error(result?.message || "Failed to load cart.");
            }

            const cart = result.data;

            setCartItems(cart?.items || []);
            setCoupon(cart?.coupon || null);

            setSummary({
                subtotal: Number(cart?.summary?.subtotal || 0),
                coupon_discount: Number(cart?.summary?.coupon_discount || 0),
                delivery_fee: Number(cart?.summary?.delivery_fee || 0),
                total: Number(cart?.summary?.total || 0),
            });

        } catch (error) {
            if (error.name !== "AbortError") {
                setError(error.message || "Something went wrong.");
            }
        } finally {
            if (!signal?.aborted && showLoading) {
                setIsLoading(false);
            }
        }
    }, [router]);

    // Initial cart fetch.
    useEffect(() => {
        const controller = new AbortController();

        fetchCart(controller.signal, true);

        return () => controller.abort();
    }, [fetchCart]);

    // Listen for cart updates.
    useEffect(() => {
        const handleCartUpdate = () => fetchCart();

        window.addEventListener("cart-updated", handleCartUpdate);

        return () => {
            window.removeEventListener("cart-updated", handleCartUpdate);
        };
    }, [fetchCart]);

    // Update quantity.
    const updateQuantity = async (itemId, quantity) => {
        if (quantity < 1 || updatingItemId !== null) return;

        try {
            setUpdatingItemId(itemId);
            setError("");

            const response = await fetch(`/api/cart/items/${itemId}`, {
                method: "PATCH",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ quantity }),
            });

            const result = await response.json().catch(() => null);

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            if (!response.ok || !result?.status) {
                throw new Error(
                    result?.errors
                        ? Object.values(result.errors).flat()[0]
                        : result?.message || "Failed to update quantity."
                );
            }

            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setError(error.message || "Failed to update quantity.");
        } finally {
            setUpdatingItemId(null);
        }
    };

    // Remove cart item.
    const removeItem = async (itemId) => {
        if (removingItemId !== null) return;

        try {
            setRemovingItemId(itemId);
            setError("");

            const response = await fetch(`/api/cart/items/${itemId}`, {
                method: "DELETE",
                headers: {
                    Accept: "application/json",
                },
            });

            const result = await response.json().catch(() => null);

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            if (!response.ok || !result?.status) {
                throw new Error(result?.message || "Failed to remove item.");
            }

            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setError(error.message || "Failed to remove item.");
        } finally {
            setRemovingItemId(null);
        }
    };

    // Apply coupon.
    const handleApplyCoupon = async (e) => {
        e.preventDefault();

        const code = couponCode.trim();

        if (!code || isApplyingCoupon || coupon) return;

        try {
            setIsApplyingCoupon(true);
            setCouponError("");

            const response = await fetch("/api/cart/coupon", {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ code }),
            });

            const result = await response.json().catch(() => null);

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            if (!response.ok || !result?.status) {
                throw new Error(
                    result?.errors
                        ? Object.values(result.errors).flat()[0]
                        : result?.message || "Failed to apply coupon."
                );
            }

            setCouponCode("");
            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setCouponError(error.message || "Failed to apply coupon.");
        } finally {
            setIsApplyingCoupon(false);
        }
    };

    // Remove applied coupon.
    const handleRemoveCoupon = async () => {
        if (isRemovingCoupon || !coupon) return;

        try {
            setIsRemovingCoupon(true);
            setCouponError("");

            const response = await fetch("/api/cart/coupon", {
                method: "DELETE",
                headers: {
                    Accept: "application/json",
                },
            });

            const result = await response.json().catch(() => null);

            if (response.status === 401) {
                router.push("/login?redirect=%2Fcart");
                return;
            }

            if (!response.ok || !result?.status) {
                throw new Error(result?.message || "Failed to remove coupon.");
            }

            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setCouponError(error.message || "Failed to remove coupon.");
        } finally {
            setIsRemovingCoupon(false);
        }
    };

    // Calculate total quantity.
    const totalItems = cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    // Loading.
    if (isLoading) {
        return <CartSkeleton />;
    }

    // Error.
    if (error && cartItems.length === 0) {
        return (
            <main className="mx-auto max-w-[1240px] px-4 py-20 text-center">
                <p className="text-red-500">{error}</p>

                <button
                    onClick={() => fetchCart(undefined, true)}
                    className="mt-5 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white"
                >
                    Try Again
                </button>
            </main>
        );
    }

    // Empty cart.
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

            {/* Heading */}
            <h1 className="mb-8 text-3xl font-extrabold uppercase tracking-tight text-gray-900 sm:text-4xl">
                Your Cart
            </h1>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_400px]">

                {/* Cart Items */}
                <div>
                    {error && (
                        <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <CartItems
                        items={cartItems}
                        apiOrigin={API_ORIGIN}
                        updatingItemId={updatingItemId}
                        removingItemId={removingItemId}
                        onUpdateQuantity={updateQuantity}
                        onRemoveItem={removeItem}
                    />
                </div>

                {/* Order Summary */}
                <CartSummary
                    summary={summary}
                    totalItems={totalItems}
                    coupon={coupon}
                    couponCode={couponCode}
                    setCouponCode={(value) => {
                        setCouponCode(value);
                        setCouponError("");
                    }}
                    couponError={couponError}
                    isApplyingCoupon={isApplyingCoupon}
                    isRemovingCoupon={isRemovingCoupon}
                    onApplyCoupon={handleApplyCoupon}
                    onRemoveCoupon={handleRemoveCoupon}
                />

            </div>
        </main>
    );
};

export default CartPage;
