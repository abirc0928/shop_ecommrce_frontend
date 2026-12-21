import React from 'react'

const ProductCardSkeleton = () => {
    return (
        <div className="animate-pulse">
            {/* Image skeleton */}
            <div className="aspect-square w-full rounded-2xl bg-gray-200" />

            {/* Product name skeleton */}
            <div className="mt-4 space-y-2">
                <div className="h-4 w-4/5 rounded bg-gray-200" />
                <div className="h-4 w-2/5 rounded bg-gray-200" />
            </div>

            {/* Rating skeleton */}
            <div className="mt-3 h-4 w-1/2 rounded bg-gray-200" />

            {/* Price skeleton */}
            <div className="mt-3 flex items-center gap-3">
                <div className="h-6 w-20 rounded bg-gray-200" />
                <div className="h-5 w-16 rounded bg-gray-200" />
                <div className="h-5 w-10 rounded-full bg-gray-200" />
            </div>
        </div>
    );
}

export default ProductCardSkeleton
