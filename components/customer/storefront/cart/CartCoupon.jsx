
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTag,
    faTimes,
    faSpinner,
} from "@fortawesome/free-solid-svg-icons";

const CartCoupon = ({
    coupon,
    couponCode,
    setCouponCode,
    couponError,
    isApplyingCoupon,
    isRemovingCoupon,
    onApplyCoupon,
    onRemoveCoupon,
}) => {
    return (
        <div className="mb-6 border-b border-gray-200 pb-6">

            <h3 className="mb-3 text-sm font-semibold text-gray-900">
                Have a promo code?
            </h3>

            {coupon ? (
                /* Applied Coupon */
                <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                    <div className="flex items-center justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-3">
                            <FontAwesomeIcon
                                icon={faTag}
                                className="text-green-600"
                            />

                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-green-700">
                                    {coupon.code}
                                </p>

                                <p className="mt-1 text-xs text-green-600">
                                    Coupon applied successfully
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onRemoveCoupon}
                            disabled={isRemovingCoupon}
                            className="shrink-0 text-sm font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
                        >
                            {isRemovingCoupon ? (
                                <FontAwesomeIcon icon={faSpinner} spin />
                            ) : (
                                <span className="flex items-center gap-1">
                                    <FontAwesomeIcon icon={faTimes} />
                                    Remove
                                </span>
                            )}
                        </button>

                    </div>
                </div>
            ) : (
                /* Coupon Input */
                <form onSubmit={onApplyCoupon} className="flex gap-2">
                    <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon code"
                        disabled={isApplyingCoupon}
                        className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black disabled:bg-gray-100"
                    />

                    <button
                        type="submit"
                        disabled={!couponCode.trim() || isApplyingCoupon}
                        className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                    >
                        {isApplyingCoupon ? (
                            <FontAwesomeIcon icon={faSpinner} spin />
                        ) : (
                            "Apply"
                        )}
                    </button>
                </form>
            )}

            {/* Coupon Error */}
            {couponError && (
                <p className="mt-2 text-xs text-red-500">
                    {couponError}
                </p>
            )}

        </div>
    );
};

export default CartCoupon;
