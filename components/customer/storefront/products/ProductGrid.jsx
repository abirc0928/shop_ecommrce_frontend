import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";


const ProductGrid = ({ products = [], isLoading = false }) => {
    // Loading state
    if (isLoading) {
        return (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
                {Array.from({ length: 8 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                ))}
            </div>
        );
    }

    // Empty state
    if (products.length === 0) {
        return (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <h3 className="text-lg font-semibold text-gray-900">
                    No Products Found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    Try changing your search or filters.
                </p>
            </div>
        );
    }

    // Products
    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
