
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faImage } from "@fortawesome/free-solid-svg-icons";
import ProductCardSkeleton from "./ProductCardSkeleton";

const ProductCard = ({ product, isLoading = false }) => {
    if (isLoading || !product) {
        return <ProductCardSkeleton />;
    }

    // Primary image, otherwise first available image
    const primaryImage =
        product.images?.find(
            (image) => Number(image.is_primary) === 1
        ) || product.images?.[0];

    // Laravel storage URL
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(
        "/api/v1",
        ""
    );

    const imageUrl = primaryImage
        ? `${API_BASE_URL}/storage/${primaryImage.image}`
        : null;

    // Get active variant prices from API
    const variants = product.variants || [];

    const prices = variants
        .map((variant) => Number(variant.price))
        .filter((price) => Number.isFinite(price));

    const discountedPrices = variants
        .map((variant) => Number(variant.discounted_price))
        .filter((price) => Number.isFinite(price));

    // Minimum original and discounted prices
    const originalPrice = prices.length
        ? Math.min(...prices)
        : 0;

    const currentPrice = discountedPrices.length
        ? Math.min(...discountedPrices)
        : originalPrice;

    // Actual discount information from API
    const hasDiscount =
        product.discount_type &&
        Number(product.discount_value) > 0;

    const discountLabel =
        product.discount_type === "percentage"
            ? `${Number(product.discount_value)}% OFF`
            : `৳${Number(product.discount_value).toLocaleString("en-BD")} OFF`;

    // Temporary mock rating
    const rating = 4.5;
    const ratingCount = 120;

    const formatPrice = (price) =>
        new Intl.NumberFormat("en-BD", {
            maximumFractionDigits: 0,
        }).format(price);

    return (
        <Link
            href={`/products/${product.slug}`}
            className="group block min-w-0"
        >
            {/* Product image */}
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F0EEED]">

                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                        <FontAwesomeIcon
                            icon={faImage}
                            className="text-4xl"
                        />
                    </div>
                )}

                {/* Discount badge */}
                {hasDiscount && (
                    <span className="absolute left-3 top-3 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                        {discountLabel}
                    </span>
                )}
            </div>

            {/* Product information */}
            <div className="mt-3">

                <h3 className="line-clamp-2 min-h-10 text-sm font-bold text-gray-900 sm:text-base">
                    {product.name}
                </h3>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-1 text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FontAwesomeIcon
                                key={star}
                                icon={faStar}
                                className="text-xs"
                            />
                        ))}
                    </div>

                    <span className="text-xs text-gray-500">
                        {rating}/5
                        <span className="ml-1">
                            ({ratingCount})
                        </span>
                    </span>
                </div>

                {/* Price */}
                <div className="mt-2 flex flex-wrap items-center gap-2">

                    <span className="text-lg font-bold text-gray-900 sm:text-xl">
                        ৳{formatPrice(currentPrice)}
                    </span>

                    {hasDiscount && (
                        <>
                            <span className="text-sm font-semibold text-gray-400 line-through">
                                ৳{formatPrice(originalPrice)}
                            </span>

                            <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-600">
                                {discountLabel}
                            </span>
                        </>
                    )}

                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
