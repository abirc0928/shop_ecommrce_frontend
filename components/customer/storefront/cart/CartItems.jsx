
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import CartItem from "./CartItem";

const CartItems = ({
    items,
    apiOrigin,
    updatingItemId,
    removingItemId,
    onUpdateQuantity,
    onRemoveItem,
}) => {
    const totalItems = items.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    return (
        <section className="rounded-2xl border border-gray-200 p-4 sm:p-6">

            {/* Section Heading */}
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                    Shopping Items
                </h2>

                <span className="text-sm text-gray-500">
                    {totalItems} items
                </span>
            </div>

            {/* API Error */}
            {/** Error is handled by parent component. */}

            {/* Cart Item List */}
            <div className="divide-y divide-gray-200">
                {items.map((item) => (
                    <CartItem
                        key={item.id}
                        item={item}
                        apiOrigin={apiOrigin}
                        updatingItemId={updatingItemId}
                        removingItemId={removingItemId}
                        onUpdateQuantity={onUpdateQuantity}
                        onRemoveItem={onRemoveItem}
                    />
                ))}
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
    );
};

export default CartItems;
