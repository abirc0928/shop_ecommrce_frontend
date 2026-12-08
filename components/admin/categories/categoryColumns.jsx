
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLayerGroup,
    faPen,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";

const categoryColumns = (onDelete) => [
    {
        key: "name",
        label: "Category Name",
        render: (category) => (
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                    <FontAwesomeIcon icon={faLayerGroup} />
                </div>
                <span className="text-sm font-semibold text-gray-800">
                    {category.name}
                </span>
            </div>
        ),
    },
    {
        key: "parent",
        label: "Parent Category",
        cellClassName: "text-sm text-gray-500",
    },
    {
        key: "subcategories",
        label: "Subcategories",
        cellClassName: "text-sm font-medium text-gray-700",
    },
    {
        key: "image",
        label: "Image",
        render: (category) => (
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                {category.image ? (
                    <img
                        src={`${process.env.NEXT_PUBLIC_API_URL.replace("/api/v1", "")}/storage/${category.image}`}
                        alt={category.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <FontAwesomeIcon
                        icon={faLayerGroup}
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
        render: (category) => (
            <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    category.status
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                }`}
            >
                {category.status ? "Active" : "Inactive"}
            </span>
        ),
    },
    {
        key: "actions",
        label: "Actions",
        headerClassName: "text-center",
        cellClassName: "text-center",
        render: (category) => (
            <div className="flex items-center justify-center gap-2">
                <Link
                    href={`/admin/categories/${category.id}/edit`}
                    title="Edit Category"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-sm text-blue-600 transition hover:bg-blue-100"
                >
                    <FontAwesomeIcon icon={faPen} />
                </Link>

                <button
                    type="button"
                    disabled={
                        category.products > 0 ||
                        category.subcategories > 0
                    }
                    onClick={() => onDelete(category)}
                    title={
                        category.products > 0 ||
                        category.subcategories > 0
                            ? "Category has products or subcategories"
                            : "Delete Category"
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-sm text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <FontAwesomeIcon icon={faTrash} />
                </button>
            </div>
        ),
    },
];

export default categoryColumns;
