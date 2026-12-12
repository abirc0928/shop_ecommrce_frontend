import CategoryTable from "@/components/admin/categories/CategoryTable";
import { fetchCategories } from "@/lib/category-cache";

export default async function CategoriesPage() {
    let initialCategories = [];
    let initialPagination = {
        currentPage: 1,
        totalPages: 1,
        total: 0,
        from: 0,
        to: 0,
    };
    let initialError = "";

    try {
        const response = await fetchCategories("?page=1&per_page=5");

        const paginator = response.data;

        initialCategories = (paginator?.data || []).map((category) => ({
            id: category.id,
            name: category.name,
            parent: category.parent?.name || "Root Category",
            products: category.products_count || 0,
            subcategories: category.children?.length || 0,
            image: category.image,
            createdAt: category.created_at
                ? new Date(category.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                })
                : "N/A",
            status: category.status,
        }));

        initialPagination = {
            currentPage: paginator.current_page,
            totalPages: paginator.last_page,
            total: paginator.total,
            from: paginator.from,
            to: paginator.to,
        };
    } catch (error) {
        initialError = error.message || "Failed to load categories.";
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <CategoryTable
                initialCategories={initialCategories}
                initialPagination={initialPagination}
                initialError={initialError}
            />
        </div>
    );
}