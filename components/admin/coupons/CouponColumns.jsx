
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPenToSquare,
    faTrash,
    faPercent,
    faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";

const formatDate = (date) => {
    if (!date) return "No expiry";

    return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const CouponColumns = (onDelete) => [
    {
        key: "code",
        label: "Coupon",
        render: (row) => (
            <div>
                <p className="font-semibold text-gray-900">
                    {row.code}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                    Coupon ID: #{row.id}
                </p>
            </div>
        ),
    },
    {
        key: "discount",
        label: "Discount",
        render: (row) => (
            <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <FontAwesomeIcon
                        icon={
                            row.discountType === "percentage"
                                ? faPercent
                                : faMoneyBillWave
                        }
                    />
                </span>

                <div>
                    <p className="font-semibold text-gray-900">
                        {row.discountType === "percentage"
                            ? `${row.discountValue}%`
                            : `৳${Number(row.discountValue).toLocaleString("en-BD")}`}
                    </p>

                    <p className="text-xs capitalize text-gray-500">
                        {row.discountType}
                    </p>
                </div>
            </div>
        ),
    },
    {
        key: "minimumOrderAmount",
        label: "Min. Order",
        render: (row) => (
            <span className="text-sm font-medium text-gray-700">
                ৳{Number(row.minimumOrderAmount).toLocaleString("en-BD")}
            </span>
        ),
    },
    {
        key: "maximumDiscount",
        label: "Max. Discount",
        render: (row) => (
            <span className="text-sm font-medium text-gray-700">
                {row.maximumDiscount !== null
                    ? `৳${Number(row.maximumDiscount).toLocaleString("en-BD")}`
                    : "N/A"}
            </span>
        ),
    },
    {
        key: "usageLimit",
        label: "Usage Limit",
        render: (row) => (
            <div>
                <p className="text-sm font-medium text-gray-800">
                    {row.usageLimit ?? "Unlimited"}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                    Per user: {row.perUserLimit ?? "Unlimited"}
                </p>
            </div>
        ),
    },
    {
        key: "expiresAt",
        label: "Expiry Date",
        render: (row) => {
            const isExpired = Number(row.status) === 2;

            return (
                <span
                    className={`text-sm ${isExpired
                            ? "font-medium text-red-600"
                            : "text-gray-600"
                        }`}
                >
                    {formatDate(row.expiresAt)}
                </span>
            );
        },
    },
    {
        key: "status",
        label: "Status",
        render: (row) => {
            const statuses = {
                1: {
                    label: "Active",
                    className: "bg-green-100 text-green-700",
                },
                0: {
                    label: "Inactive",
                    className: "bg-gray-100 text-gray-600",
                },
                2: {
                    label: "Expired",
                    className: "bg-red-100 text-red-700",
                },
            };

            const currentStatus =
                statuses[Number(row.status)] ?? statuses[0];

            return (
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${currentStatus.className}`}
                >
                    {currentStatus.label}
                </span>
            );
        },
    },
    {
        key: "actions",
        label: "Actions",
        render: (row) => (
            <div className="flex items-center gap-2">
                <Link
                    href={`/admin/coupons/${row.id}/edit`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                    title="Edit Coupon"
                >
                    <FontAwesomeIcon icon={faPenToSquare} />
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(row)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100"
                    title="Delete Coupon"
                >
                    <FontAwesomeIcon icon={faTrash} />
                </button>
            </div>
        ),
    },
];

export default CouponColumns;
