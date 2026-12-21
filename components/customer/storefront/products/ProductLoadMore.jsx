
"use client";

const ProductLoadMore = ({
    currentPage = 1,
    lastPage = 1,
    isLoading = false,
    onLoadMore,
}) => {
    // সব products load হয়ে গেলে button দেখাবো না
    if (currentPage >= lastPage) {
        return null;
    }

    return (
        <div className="mt-12 flex justify-center">
            <button
                type="button"
                onClick={onLoadMore}
                disabled={isLoading}
                className="min-w-[180px] rounded-full border border-gray-300 px-8 py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isLoading ? "Loading..." : "Load More"}
            </button>
        </div>
    );
};

export default ProductLoadMore;
