
import ProductTable from "@/components/admin/products/ProductTable";
import { fetchProducts } from "@/lib/product-cache";

export default async function ProductsPage() {
    let initialProducts = [];

    let initialPagination = {
        currentPage: 1,
        totalPages: 1,
        total: 0,
        from: 0,
        to: 0,
    };

    let initialError = "";

    try {
        const response = await fetchProducts("?page=1&per_page=5");

        const paginator = response.data;

        initialProducts = (paginator?.data || []).map((product) => {
            const variants = product.variants || [];

            const prices = variants.map((variant) =>
                Number(variant.price)
            );

            const totalStock = variants.reduce(
                (total, variant) => total + Number(variant.stock || 0),
                0
            );

            const primaryImage =
                product.images?.find((image) => image.is_primary) ||
                product.images?.[0];

            return {
                id: product.id,
                slug: product.slug,
                name: product.name,
                category: product.category?.name || "Uncategorized",
                price: prices.length ? Math.min(...prices) : 0,
                stock: totalStock,
                image: primaryImage?.image || null,
                createdAt: product.created_at
                    ? new Date(product.created_at).toLocaleDateString(
                        "en-GB",
                        {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        }
                    )
                    : "N/A",
                status: product.status,
            };
        });

        initialPagination = {
            currentPage: paginator.current_page,
            totalPages: paginator.last_page,
            total: paginator.total,
            from: paginator.from,
            to: paginator.to,
        };
    } catch (error) {
        initialError = error.message || "Failed to load products.";
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <ProductTable
                initialProducts={initialProducts}
                initialPagination={initialPagination}
                initialError={initialError}
            />
        </div>
    );
}
