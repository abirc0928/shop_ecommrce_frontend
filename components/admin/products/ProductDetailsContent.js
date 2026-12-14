
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft,
    faPen,
    faBoxOpen,
    faImage,
    faLayerGroup,
    faTag,
    faWarehouse,
} from "@fortawesome/free-solid-svg-icons";

const API_ORIGIN = process.env.NEXT_PUBLIC_API_URL?.replace(
    /\/api\/v1\/?$/,
    ""
);

const smallIconStyle = {
    width: "16px",
    height: "16px",
    minWidth: "16px",
    flexShrink: 0,
};

const mediumIconStyle = {
    width: "20px",
    height: "20px",
    minWidth: "20px",
    flexShrink: 0,
};

const largeIconStyle = {
    width: "32px",
    height: "32px",
    minWidth: "32px",
    flexShrink: 0,
};

const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

const ProductDetailsContent = ({ product, isModal = false }) => {
    if (!product) return null;

    const images = product.images || [];
    const variants = product.variants || [];

    const primaryImage =
        images.find((image) => image.is_primary) || images[0];

    const totalStock = variants.reduce(
        (total, variant) => total + Number(variant.stock || 0),
        0
    );

    const prices = variants.map((variant) => Number(variant.price));

    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 0;

    const summaryCards = [
        {
            label: "Total Variants",
            value: variants.length,
            icon: faLayerGroup,
        },
        {
            label: "Total Images",
            value: images.length,
            icon: faImage,
        },
        {
            label: "Total Stock",
            value: totalStock,
            icon: faWarehouse,
        },
        {
            label: "Starting Price",
            value: `৳${minPrice.toLocaleString("en-BD")}`,
            icon: faTag,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    {!isModal && (
                        <Link
                            href="/admin/products"
                            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
                        >
                            <FontAwesomeIcon
                                icon={faArrowLeft}
                                style={smallIconStyle}
                            />
                            Back to Products
                        </Link>
                    )}

                    <h1 className="text-2xl font-bold text-gray-900">
                        {product.name}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        View complete product information and variants.
                    </p>
                </div>

                <Link
                    href={`/admin/products/view/${encodeURIComponent(product.slug)}/edit`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                    <FontAwesomeIcon
                        icon={faPen}
                        style={smallIconStyle}
                    />
                    Edit Product
                </Link>
            </div>

            {/* Product Overview */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                        {primaryImage ? (
                            <img
                                src={`${API_ORIGIN}/storage/${primaryImage.image}`}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <FontAwesomeIcon
                                icon={faBoxOpen}
                                className="text-gray-400"
                                style={largeIconStyle}
                            />
                        )}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                            <h2 className="text-xl font-bold text-gray-900">
                                {product.name}
                            </h2>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${product.status
                                        ? "bg-green-50 text-green-700"
                                        : "bg-red-50 text-red-600"
                                    }`}
                            >
                                {product.status ? "Active" : "Inactive"}
                            </span>
                        </div>

                        <p className="mt-2 break-all text-sm text-gray-500">
                            Slug: {product.slug}
                        </p>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                            {product.description ||
                                "No description available."}
                        </p>

                        <p className="mt-3 text-sm font-medium text-gray-700">
                            Category:{" "}
                            {product.category?.name || "Uncategorized"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {summaryCards.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium text-gray-500">
                                {item.label}
                            </p>

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                <FontAwesomeIcon
                                    icon={item.icon}
                                    className="text-gray-400"
                                    style={mediumIconStyle}
                                />
                            </div>
                        </div>

                        <p className="mt-3 text-2xl font-bold text-gray-900">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Product Images */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-gray-900">
                        Product Images
                    </h2>

                    <span className="text-sm text-gray-500">
                        {images.length} Images
                    </span>
                </div>

                {images.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {images.map((image) => (
                            <div
                                key={image.id}
                                className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                            >
                                <img
                                    src={`${API_ORIGIN}/storage/${image.image}`}
                                    alt={product.name}
                                    className="aspect-square w-full object-cover"
                                />

                                {image.is_primary ? (
                                    <span className="absolute left-2 top-2 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
                                        Primary
                                    </span>
                                ) : <span className="absolute left-2 top-2 rounded-full bg-gray-700 px-3 py-1 text-xs font-semibold text-white">
                                    Secoundary
                                </span>}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg bg-gray-50 py-10 text-center">
                        <FontAwesomeIcon
                            icon={faImage}
                            className="text-gray-300"
                            style={largeIconStyle}
                        />

                        <p className="mt-2 text-sm text-gray-500">
                            No images available.
                        </p>
                    </div>
                )}
            </div>

            {/* Product Variants */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-200 p-5">
                    <h2 className="text-lg font-bold text-gray-900">
                        Product Variants
                    </h2>

                    <span className="text-sm text-gray-500">
                        {variants.length} Variants
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                        <thead className="bg-gray-50">
                            <tr>
                                {[
                                    "SKU",
                                    "Size",
                                    "Color",
                                    "Price",
                                    "Stock",
                                    "Status",
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {variants.map((variant) => (
                                <tr
                                    key={variant.id}
                                    className="hover:bg-gray-50"
                                >
                                    <td className="px-5 py-4 text-sm font-medium text-gray-800">
                                        {variant.sku}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {variant.size || "N/A"}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {variant.color || "N/A"}
                                    </td>

                                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                                        ৳
                                        {Number(variant.price).toLocaleString(
                                            "en-BD"
                                        )}
                                    </td>

                                    <td className="px-5 py-4 text-sm font-medium text-gray-700">
                                        {variant.stock}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${variant.status
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-red-50 text-red-600"
                                                }`}
                                        >
                                            {variant.status
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {variants.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-10 text-center text-sm text-gray-500"
                                    >
                                        No variants available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Additional Information */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-bold text-gray-900">
                    Additional Information
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Product ID
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            #{product.id}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Category
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            {product.category?.name || "Uncategorized"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Created Date
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            {formatDate(product.created_at)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Last Updated
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            {formatDate(product.updated_at)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Price Range
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            ৳{minPrice.toLocaleString("en-BD")} - ৳
                            {maxPrice.toLocaleString("en-BD")}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsContent;
