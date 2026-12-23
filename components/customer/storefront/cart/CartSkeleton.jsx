import React from 'react'

const CartSkeleton = () => {
    return (
        <main className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 lg:px-8 animate-pulse">

            {/* Breadcrumb Skeleton */}
            <div className="mb-6 flex items-center gap-2">
                <div className="h-4 w-12 rounded bg-gray-200" />
                <div className="h-4 w-3 rounded bg-gray-200" />
                <div className="h-4 w-20 rounded bg-gray-200" />
            </div>

            {/* Heading Skeleton */}
            <div className="mb-8 h-10 w-56 rounded-lg bg-gray-200 sm:w-72" />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_400px]">

                {/* Cart Items Skeleton */}
                <section className="rounded-2xl border border-gray-200 p-4 sm:p-6">

                    <div className="mb-5 flex items-center justify-between">
                        <div className="h-6 w-36 rounded bg-gray-200" />
                        <div className="h-4 w-16 rounded bg-gray-200" />
                    </div>

                    <div className="divide-y divide-gray-200">

                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="flex gap-4 py-5 first:pt-0 sm:gap-6"
                            >

                                {/* Product Image */}
                                <div className="h-28 w-24 shrink-0 rounded-xl bg-gray-200 sm:h-36 sm:w-32" />

                                {/* Product Information */}
                                <div className="flex min-w-0 flex-1 flex-col justify-between">

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="h-5 w-3/4 rounded bg-gray-200" />
                                            <div className="h-5 w-5 rounded bg-gray-200" />
                                        </div>

                                        <div className="h-3 w-24 rounded bg-gray-200" />
                                        <div className="h-3 w-28 rounded bg-gray-200" />
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-end justify-between gap-3">

                                        {/* Price */}
                                        <div className="space-y-2">
                                            <div className="h-5 w-24 rounded bg-gray-200" />
                                            <div className="h-3 w-28 rounded bg-gray-200" />
                                        </div>

                                        {/* Quantity */}
                                        <div className="h-10 w-28 rounded-full bg-gray-200" />

                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Continue Shopping */}
                    <div className="mt-6 border-t border-gray-200 pt-5">
                        <div className="h-4 w-32 rounded bg-gray-200" />
                    </div>
                </section>

                {/* Order Summary Skeleton */}
                <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">

                    <div className="mb-6 h-7 w-40 rounded bg-gray-200" />

                    <div className="space-y-5">

                        <div className="flex justify-between">
                            <div className="h-4 w-28 rounded bg-gray-200" />
                            <div className="h-4 w-20 rounded bg-gray-200" />
                        </div>

                        <div className="flex justify-between">
                            <div className="h-4 w-24 rounded bg-gray-200" />
                            <div className="h-4 w-16 rounded bg-gray-200" />
                        </div>

                        <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between">
                                <div className="h-5 w-16 rounded bg-gray-200" />
                                <div className="h-6 w-24 rounded bg-gray-200" />
                            </div>
                        </div>

                    </div>

                    {/* Checkout Button */}
                    <div className="mt-7 h-14 w-full rounded-full bg-gray-200" />

                </aside>
            </div>
        </main>
    );
};


export default CartSkeleton

