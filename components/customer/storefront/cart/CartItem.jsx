
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTrash,
    faSpinner,
    faMinus,
    faPlus,
} from "@fortawesome/free-solid-svg-icons";

const CartItem = ({
    item,
    apiOrigin,
    updatingItemId,
    removingItemId,
    onUpdateQuantity,
    onRemoveItem,
}) => {
    const variant = item.product_variant;
    const product = variant?.product;

    if (!product || !variant) return null;

    const currentPrice = Number(
        item.unit_price ?? variant.price
    );

    const originalPrice = Number(variant.price);
    const hasDiscount = currentPrice < originalPrice;

    const primaryImage =
        product.images?.find((image) => image.is_primary) ||
        product.images?.[0];

    const isUpdating = updatingItemId === item.id;
    const isRemoving = removingItemId === item.id;

    const formatPrice = (price) =>
        `৳${Number(price).toLocaleString("en-BD", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    const getImageUrl = (image) => {
        if (!image) return "/images/product-placeholder.png";

        if (image.startsWith("http")) return image;

        return `${apiOrigin}/storage/${image.replace(/^\/+/, "")}`;
    };

    return (
        <div className="flex gap-4 py-5 first:pt-0 last:pb-0 sm:gap-6">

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

                        <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            disabled={isRemoving || isUpdating}
                            title="Remove item"
                            aria-label="Remove product"
                            className="shrink-0 text-red-500 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            {isRemoving ? (
                                <FontAwesomeIcon icon={faSpinner} spin />
                            ) : (
                                <FontAwesomeIcon icon={faTrash} />
                            )}
                        </button>
                    </div>

                    {variant.size && (
                        <p className="mt-2 text-sm text-gray-500">
                            Size: <span className="font-medium text-gray-900">{variant.size}</span>
                        </p>
                    )}

                    {variant.color && (
                        <p className="mt-1 text-sm text-gray-500">
                            Color: <span className="font-medium text-gray-900">{variant.color}</span>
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
                                Number(item.line_total ?? currentPrice * item.quantity)
                            )}
                        </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 rounded-full bg-gray-100 px-3 py-2">
                        <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            disabled={
                                item.quantity <= 1 ||
                                isUpdating ||
                                isRemoving ||
                                updatingItemId !== null
                            }
                            aria-label="Decrease quantity"
                            className="text-gray-700 transition hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            <FontAwesomeIcon icon={faMinus} />
                        </button>

                        <span className="min-w-5 text-center text-sm font-semibold text-gray-900">
                            {isUpdating ? (
                                <FontAwesomeIcon icon={faSpinner} spin />
                            ) : (
                                item.quantity
                            )}
                        </span>

                        <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            disabled={
                                isUpdating ||
                                isRemoving ||
                                updatingItemId !== null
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
};

export default CartItem;
