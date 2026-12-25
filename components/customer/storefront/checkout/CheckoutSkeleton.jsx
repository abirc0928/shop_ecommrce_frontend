import React from 'react'

const CheckoutSkeleton = () => {
    return (
        <main className="mx-auto max-w-[1240px] animate-pulse px-4 py-8 sm:px-6 lg:px-8">

            {/* Breadcrumb Skeleton */}
            <div className="mb-6 flex gap-2">
                <div className="h-4 w-12 rounded bg-gray-200" />
                <div className="h-4 w-4 rounded bg-gray-200" />
                <div className="h-4 w-12 rounded bg-gray-200" />
                <div className="h-4 w-4 rounded bg-gray-200" />
                <div className="h-4 w-20 rounded bg-gray-200" />
            </div>

            {/* Heading Skeleton */}
            <div className="mb-8 flex items-center justify-between">
                <div className="h-10 w-48 rounded-lg bg-gray-200" />
                <div className="h-5 w-28 rounded bg-gray-200" />
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_400px]">

                {/* Left Section */}
                <div className="space-y-6">

                    {/* Shipping Information */}
                    <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
                        <div className="mb-6 h-7 w-56 rounded bg-gray-200" />

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div key={index}>
                                    <div className="mb-2 h-4 w-24 rounded bg-gray-200" />
                                    <div className="h-12 w-full rounded-xl bg-gray-100" />
                                </div>
                            ))}

                            <div className="sm:col-span-2">
                                <div className="mb-2 h-4 w-28 rounded bg-gray-200" />
                                <div className="h-24 w-full rounded-xl bg-gray-100" />
                            </div>

                            <div className="sm:col-span-2">
                                <div className="mb-2 h-4 w-36 rounded bg-gray-200" />
                                <div className="h-20 w-full rounded-xl bg-gray-100" />
                            </div>
                        </div>
                    </section>

                    {/* Payment Method */}
                    <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
                        <div className="mb-6 h-7 w-44 rounded bg-gray-200" />

                        <div className="space-y-4">
                            {Array.from({ length: 2 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 rounded-xl border border-gray-200 p-4"
                                >
                                    <div className="h-4 w-4 rounded-full bg-gray-200" />
                                    <div className="h-11 w-11 rounded-lg bg-gray-200" />
                                    <div className="flex-1">
                                        <div className="mb-2 h-4 w-36 rounded bg-gray-200" />
                                        <div className="h-3 w-56 max-w-full rounded bg-gray-100" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Section: Order Summary */}
                <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">
                    <div className="mb-6 h-7 w-40 rounded bg-gray-200" />

                    <div className="mb-5 space-y-5">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="flex justify-between gap-3">
                                <div className="flex-1">
                                    <div className="mb-2 h-4 w-32 rounded bg-gray-200" />
                                    <div className="h-3 w-20 rounded bg-gray-100" />
                                </div>
                                <div className="h-4 w-16 rounded bg-gray-200" />
                            </div>
                        ))}
                    </div>

                    <div className="space-y-5 border-t border-gray-200 pt-5">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="flex justify-between">
                                <div className="h-4 w-24 rounded bg-gray-200" />
                                <div className="h-4 w-16 rounded bg-gray-200" />
                            </div>
                        ))}

                        <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between">
                                <div className="h-5 w-16 rounded bg-gray-200" />
                                <div className="h-6 w-24 rounded bg-gray-200" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-7 h-14 w-full rounded-full bg-gray-200" />

                    <div className="mx-auto mt-4 h-3 w-48 rounded bg-gray-100" />
                </aside>
            </div>
        </main>
    );
};

export default CheckoutSkeleton
