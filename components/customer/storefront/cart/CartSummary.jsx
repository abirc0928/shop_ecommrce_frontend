
import Link from "next/link";
import CartCoupon from "./CartCoupon";

const CartSummary = ({
    summary,
    totalItems,
    coupon,
    couponCode,
    setCouponCode,
    couponError,
    isApplyingCoupon,
    isRemovingCoupon,
    onApplyCoupon,
    onRemoveCoupon,
}) => {
    const formatPrice = (price) => {
        return `৳${Number(price).toLocaleString("en-BD", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    return (
        <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">

            <h2 className="mb-6 text-xl font-bold text-gray-900">
                Order Summary
            </h2>

            {/* Coupon Section */}
            <CartCoupon
                coupon={coupon}
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                couponError={couponError}
                isApplyingCoupon={isApplyingCoupon}
                isRemovingCoupon={isRemovingCoupon}
                onApplyCoupon={onApplyCoupon}
                onRemoveCoupon={onRemoveCoupon}
            />

            <div className="space-y-4">

                {/* Subtotal */}
                <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                        Subtotal ({totalItems} items)
                    </span>

                    <span className="font-semibold text-gray-900">
                        {formatPrice(summary.subtotal)}
                    </span>
                </div>

                {/* Coupon Discount */}
                {summary.coupon_discount > 0 && (
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-green-600">
                            Coupon Discount
                        </span>

                        <span className="font-semibold text-green-600">
                            -{formatPrice(summary.coupon_discount)}
                        </span>
                    </div>
                )}

                {/* Delivery Fee */}
                <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                        Delivery Fee
                    </span>

                    <span className="font-semibold text-gray-900">
                        {formatPrice(summary.delivery_fee)}
                    </span>
                </div>

                {/* Total */}
                <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900">
                            Total
                        </span>

                        <span className="text-xl font-bold text-gray-900">
                            {formatPrice(summary.total)}
                        </span>
                    </div>
                </div>

            </div>

            {/* Checkout Button */}
            <Link
                href="/checkout"
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
                Go to Checkout
                <span>→</span>
            </Link>

        </aside>
    );
};

export default CartSummary;
