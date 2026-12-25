
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft,
    faMoneyBillWave,
    faCreditCard,
    faLock,
    faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import CheckoutSkeleton from "@/components/customer/storefront/checkout/CheckoutSkeleton";

const CheckoutPage = () => {
    const router = useRouter();

    // Cart states.
    const [cartItems, setCartItems] = useState([]);
    const [coupon, setCoupon] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [summary, setSummary] = useState({
        subtotal: 0,
        coupon_discount: 0,
        delivery_fee: 0,
        total: 0,
    });

    // Payment method.
    const [paymentMethod, setPaymentMethod] = useState(
        "cash_on_delivery"
    );

    // Shipping information.
    const [shippingInfo, setShippingInfo] = useState({
        shipping_name: "",
        shipping_email: "",
        shipping_phone: "",
        shipping_address: "",
        shipping_city: "",
        shipping_postal_code: "",
        shipping_country: "Bangladesh",
        notes: "",
    });

    // Loading and error states.
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch cart data.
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
                router.push("/login?redirect=%2Fcheckout");
                return;
            }

            const result = await response.json().catch(() => null);

            if (!response.ok || !result?.status) {
                throw new Error(
                    result?.message || "Failed to load cart."
                );
            }

            const cart = result.data;

            // Redirect if cart is empty.
            if (!cart?.items?.length) {
                router.replace("/cart");
                return;
            }

            setCartItems(cart.items);
            setCoupon(cart.coupon || null);

            setSummary({
                subtotal: Number(cart?.summary?.subtotal || 0),
                coupon_discount: Number(
                    cart?.summary?.coupon_discount || 0
                ),
                delivery_fee: Number(
                    cart?.summary?.delivery_fee || 0
                ),
                total: Number(cart?.summary?.total || 0),
            });

        } catch (error) {
            if (error.name !== "AbortError") {
                setError(
                    error.message || "Something went wrong."
                );
            }
        } finally {
            if (!signal?.aborted) {
                setIsLoading(false);
            }
        }
    }, [router]);

    // Initial cart fetch.
    useEffect(() => {
        const controller = new AbortController();

        fetchCart(controller.signal);

        return () => controller.abort();
    }, [fetchCart]);

    // Handle shipping input changes.
    const handleChange = (e) => {
        const { name, value } = e.target;

        setShippingInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle checkout form submission.
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setError("");

        try {
            const checkoutData = {
                ...shippingInfo,
                payment_method: paymentMethod,
            };

            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(checkoutData),
            });

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Checkout failed."
                );
            }

            const order = result.data.order;

            if (paymentMethod === "cash_on_delivery") {
                router.push(
                    `/checkout/success?order_id=${order.order_number}`
                );
            } else {
                router.push(
                    `/checkout/payment?order_id=${order.order_number}`
                );
            }
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Format price.
    const formatPrice = (price) => {
        return `৳${Number(price).toLocaleString("en-BD", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    // Calculate total quantity.
    const totalItems = cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    // Loading state.
    if (isLoading) {
        return <CheckoutSkeleton />
    }

    // Error state.
    if (error) {
        return (
            <main className="mx-auto max-w-[1240px] px-4 py-20 text-center">
                <p className="text-sm text-red-500">
                    {error}
                </p>

                <button
                    type="button"
                    onClick={() => fetchCart(undefined)}
                    className="mt-5 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                    Try Again
                </button>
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

                <Link href="/cart" className="hover:text-black">
                    Cart
                </Link>

                <span>/</span>

                <span className="font-medium text-gray-900">
                    Checkout
                </span>
            </div>

            {/* Heading */}
            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-extrabold uppercase tracking-tight text-gray-900 sm:text-4xl">
                    Checkout
                </h1>

                <Link
                    href="/cart"
                    className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to Cart
                </Link>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_400px]">

                    {/* Left Section */}
                    <div className="space-y-6">

                        {/* Shipping Information */}
                        <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">

                            <div className="mb-6 flex items-center gap-3">
                                <FontAwesomeIcon
                                    icon={faMapMarkerAlt}
                                    className="text-gray-700"
                                />

                                <h2 className="text-xl font-bold text-gray-900">
                                    Shipping Information
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {[
                                    {
                                        name: "shipping_name",
                                        label: "Full Name",
                                        type: "text",
                                        placeholder: "Enter your full name",
                                    },
                                    {
                                        name: "shipping_email",
                                        label: "Email Address",
                                        type: "email",
                                        placeholder: "Enter your email",
                                    },
                                    {
                                        name: "shipping_phone",
                                        label: "Phone Number",
                                        type: "tel",
                                        placeholder: "Enter your phone number",
                                    },
                                    {
                                        name: "shipping_city",
                                        label: "City",
                                        type: "text",
                                        placeholder: "Enter your city",
                                    },
                                    {
                                        name: "shipping_postal_code",
                                        label: "Postal Code",
                                        type: "text",
                                        placeholder: "Enter postal code",
                                    },
                                    {
                                        name: "shipping_country",
                                        label: "Country",
                                        type: "text",
                                        placeholder: "Enter country",
                                    },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            {field.label}

                                            {field.name !== "shipping_postal_code" && (
                                                <span className="text-red-500">
                                                    {" "}*
                                                </span>
                                            )}
                                        </label>

                                        <input
                                            type={field.type}
                                            name={field.name}
                                            value={shippingInfo[field.name]}
                                            onChange={handleChange}
                                            placeholder={field.placeholder}
                                            required={
                                                field.name !== "shipping_postal_code"
                                            }
                                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                                        />
                                    </div>
                                ))}

                                {/* Full Address */}
                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Full Address
                                        <span className="text-red-500"> *</span>
                                    </label>

                                    <textarea
                                        name="shipping_address"
                                        value={shippingInfo.shipping_address}
                                        onChange={handleChange}
                                        rows={3}
                                        required
                                        placeholder="House, Road, Area..."
                                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                                    />
                                </div>

                                {/* Order Notes */}
                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Order Notes (Optional)
                                    </label>

                                    <textarea
                                        name="notes"
                                        value={shippingInfo.notes}
                                        onChange={handleChange}
                                        rows={2}
                                        placeholder="Any special instructions?"
                                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                                    />
                                </div>

                            </div>
                        </section>

                        {/* Payment Method */}
                        <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">

                            <h2 className="mb-6 text-xl font-bold text-gray-900">
                                Payment Method
                            </h2>

                            <div className="space-y-4">

                                {/* Cash on Delivery */}
                                <label
                                    className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition ${paymentMethod === "cash_on_delivery"
                                        ? "border-black bg-gray-50"
                                        : "border-gray-200 hover:border-gray-400"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment_method"
                                        value="cash_on_delivery"
                                        checked={
                                            paymentMethod === "cash_on_delivery"
                                        }
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                        className="mt-1 accent-black"
                                    />

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                                        <FontAwesomeIcon
                                            icon={faMoneyBillWave}
                                            className="text-lg text-gray-700"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-900">
                                            Cash on Delivery
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Pay with cash when your order is delivered.
                                        </p>
                                    </div>
                                </label>

                                {/* Online Payment */}
                                <label
                                    className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition ${paymentMethod === "stripe"
                                        ? "border-black bg-gray-50"
                                        : "border-gray-200 hover:border-gray-400"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment_method"
                                        value="stripe"
                                        checked={paymentMethod === "stripe"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                        className="mt-1 accent-black"
                                    />

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                                        <FontAwesomeIcon
                                            icon={faCreditCard}
                                            className="text-lg text-gray-700"
                                        />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900">
                                            Online Payment
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Pay securely using your card through Stripe.
                                        </p>

                                        {paymentMethod === "stripe" && (
                                            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                                                <FontAwesomeIcon icon={faLock} />
                                                Secure payment powered by Stripe.
                                            </div>
                                        )}
                                    </div>
                                </label>

                            </div>
                        </section>

                    </div>

                    {/* Right Section: Order Summary */}
                    <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">

                        <h2 className="mb-6 text-xl font-bold text-gray-900">
                            Order Summary
                        </h2>

                        {/* Cart Items */}
                        <div className="mb-5 space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-start justify-between gap-3"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-gray-900">
                                            {item.product_variant?.product?.name ||
                                                item.product_name ||
                                                "Product"}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>

                                    <span className="shrink-0 text-sm font-semibold text-gray-900">
                                        {formatPrice(
                                            item.line_total ?? (
                                                Number(item.unit_price || 0) *
                                                Number(item.quantity || 0)
                                            )
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-200 pt-5">
                            <div className="space-y-4">

                                {/* Subtotal */}
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-500">
                                        Subtotal ({totalItems} items)
                                    </span>

                                    <span className="text-sm font-semibold text-gray-900">
                                        {formatPrice(summary.subtotal)}
                                    </span>
                                </div>

                                {/* Coupon */}
                                {summary.coupon_discount > 0 && (
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-sm text-green-600">
                                            Coupon Discount
                                            {coupon?.code && ` (${coupon.code})`}
                                        </span>

                                        <span className="text-sm font-semibold text-green-600">
                                            -{formatPrice(summary.coupon_discount)}
                                        </span>
                                    </div>
                                )}

                                {/* Delivery Fee */}
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-500">
                                        Delivery Fee
                                    </span>

                                    <span className="text-sm font-semibold text-gray-900">
                                        {formatPrice(summary.delivery_fee)}
                                    </span>
                                </div>

                                {/* Total */}
                                <div className="border-t border-gray-200 pt-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-semibold text-gray-900">
                                            Total
                                        </span>

                                        <span className="text-xl font-bold text-gray-900">
                                            {formatPrice(summary.total)}
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Place Order */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting
                                ? "Processing..."
                                : paymentMethod === "cash_on_delivery"
                                    ? "Place Order"
                                    : "Continue to Payment"}

                            {!isSubmitting && <span>→</span>}
                        </button>

                        <p className="mt-4 text-center text-xs text-gray-400">
                            <FontAwesomeIcon
                                icon={faLock}
                                className="mr-1"
                            />
                            Your information is protected and secure.
                        </p>

                    </aside>

                </div>
            </form>
        </main>
    );
};

export default CheckoutPage;
