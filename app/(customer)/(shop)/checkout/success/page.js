
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCheck,
    faShoppingBag,
    faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const CheckoutSuccessPage = () => {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("order_id");

    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
            <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-10">

                {/* Success Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                    <FontAwesomeIcon
                        icon={faCheck}
                        className="text-3xl text-green-600"
                    />
                </div>

                {/* Heading */}
                <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                    Order Placed Successfully!
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Thank you for your order. We have received your
                    order and will process it shortly.
                </p>

                {/* Order Information */}
                {orderId && (
                    <div className="mt-7 rounded-xl bg-gray-50 p-5">
                        <p className="text-sm text-gray-500">
                            Your Order ID
                        </p>

                        <p className="mt-2 text-xl font-bold text-gray-900">
                            #{orderId}
                        </p>
                    </div>
                )}

                {/* Payment Information */}
                <div className="mt-5 rounded-xl border border-gray-200 p-4">
                    <p className="text-sm font-medium text-gray-900">
                        Cash on Delivery
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        You can pay when your order is delivered.
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3">
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800"
                    >
                        <FontAwesomeIcon icon={faShoppingBag} />
                        Continue Shopping
                    </Link>

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-gray-600 transition hover:text-black"
                    >
                        Back to Home
                        <FontAwesomeIcon icon={faArrowRight} />
                    </Link>
                </div>

            </div>
        </main>
    );
};

export default CheckoutSuccessPage;
