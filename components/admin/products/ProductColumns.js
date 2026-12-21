
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBoxOpen,
    faPen,
    faTrash,
    faEye,
} from "@fortawesome/free-solid-svg-icons";

const API_ORIGIN = process.env.NEXT_PUBLIC_API_URL?.replace(
    /\/api\/v1\/?$/,
    ""
);

const ProductColumns = (onDelete) => [
    {
        key: "name",
        label: "Product Name",
        render: (product) => (
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                    <FontAwesomeIcon icon={faBoxOpen} />
                </div>

                <span className="text-sm font-semibold text-gray-800">
                    {product.name}
                </span>
            </div>
        ),
    },
    {
        key: "slug",
        label: "Slug",
        cellClassName: "text-sm text-gray-500",
    },
    {
        key: "category",
        label: "Category",
        cellClassName: "text-sm font-medium text-gray-700",
    },
    {
        key: "price",
        label: "Price",
        render: (product) => (
            <span className="text-sm font-semibold text-gray-800">
                ৳{Number(product.price).toLocaleString("en-BD")}
            </span>
        ),
    },
    {
        key: "discount",
        label: "Discount",
        render: (product) => {
            const hasDiscount =
                product.discount_type &&
                Number(product.discount_value) > 0;

            if (!hasDiscount) {
                return (
                    <span className="text-sm text-gray-400">
                        No Discount
                    </span>
                );
            }

            return (
                <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                    {product.discount_type === "percentage"
                        ? `${Number(product.discount_value)}% OFF`
                        : `৳${Number(product.discount_value).toLocaleString("en-BD")} OFF`}
                </span>
            );
        },
    },
    {
        key: "stock",
        label: "Stock",
        render: (product) => (
            <span
                className={`text-sm font-semibold ${product.stock > 0
                        ? "text-gray-700"
                        : "text-red-600"
                    }`}
            >
                {product.stock}
            </span>
        ),
    },
    {
        key: "image",
        label: "Image",
        render: (product) => (
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                {product.image ? (
                    <img
                        src={`${API_ORIGIN}/storage/${product.image}`}
                        alt={product.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <FontAwesomeIcon
                        icon={faBoxOpen}
                        className="text-gray-400"
                    />
                )}
            </div>
        ),
    },
    {
        key: "createdAt",
        label: "Created Date",
        cellClassName: "whitespace-nowrap text-sm text-gray-500",
    },
    {
        key: "status",
        label: "Status",
        render: (product) => (
            <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${product.status
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
            >
                {product.status ? "Active" : "Inactive"}
            </span>
        ),
    },
    {
        key: "actions",
        label: "Actions",
        headerClassName: "text-center",
        cellClassName: "text-center",
        render: (product) => (
            <div className="flex items-center justify-center gap-2">
                {/* Details */}
                <Link
                    href={`/admin/products/view/${encodeURIComponent(product.slug)}`}
                    title="View Product Details"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-600 transition hover:bg-gray-100"
                >
                    <FontAwesomeIcon icon={faEye} />
                </Link>

                {/* Edit */}
                <Link
                    href={`/admin/products/view/${encodeURIComponent(product.slug)}/edit`}
                    title="Edit Product"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-sm text-blue-600 transition hover:bg-blue-100"
                >
                    <FontAwesomeIcon icon={faPen} />
                </Link>

                {/* Delete */}
                <button
                    type="button"
                    onClick={() => onDelete(product)}
                    title="Delete Product"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-sm text-red-600 transition hover:bg-red-100"
                >
                    <FontAwesomeIcon icon={faTrash} />
                </button>
            </div>
        ),
    },
];

export default ProductColumns;
