
const ProductDetailsSkeleton = () => {
    return (
        <div className="container mx-auto px-4 py-8 animate-pulse">

            {/* Breadcrumb Skeleton */}
            <div className="mb-8 flex gap-3">
                <div className="h-4 w-16 rounded bg-gray-200" />
                <div className="h-4 w-20 rounded bg-gray-200" />
                <div className="h-4 w-24 rounded bg-gray-200" />
            </div>

            {/* Product Main Section */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

                {/* Gallery Skeleton */}
                <div className="flex flex-col-reverse gap-4 md:flex-row">

                    <div className="flex gap-3 md:w-1/4 md:flex-col">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="aspect-square w-20 rounded-xl bg-gray-200 md:w-full"
                            />
                        ))}
                    </div>

                    <div className="aspect-square w-full rounded-2xl bg-gray-200 md:flex-1" />
                </div>

                {/* Product Information Skeleton */}
                <div className="space-y-5">

                    <div className="h-9 w-3/4 rounded bg-gray-200" />

                    <div className="h-5 w-32 rounded bg-gray-200" />

                    <div className="h-9 w-48 rounded bg-gray-200" />

                    <div className="space-y-2">
                        <div className="h-4 w-full rounded bg-gray-200" />
                        <div className="h-4 w-full rounded bg-gray-200" />
                        <div className="h-4 w-2/3 rounded bg-gray-200" />
                    </div>

                    <div className="h-px w-full bg-gray-200" />

                    <div className="h-5 w-28 rounded bg-gray-200" />

                    <div className="flex gap-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-10 w-10 rounded-full bg-gray-200"
                            />
                        ))}
                    </div>

                    <div className="h-5 w-24 rounded bg-gray-200" />

                    <div className="flex gap-3">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="h-10 w-16 rounded-full bg-gray-200"
                            />
                        ))}
                    </div>

                    <div className="h-12 w-full rounded-full bg-gray-200" />

                    <div className="h-12 w-full rounded-full bg-gray-200" />

                </div>
            </div>

            {/* Tabs Skeleton */}
            <div className="mt-16">
                <div className="flex gap-8 border-b pb-4">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="h-5 w-28 rounded bg-gray-200"
                        />
                    ))}
                </div>
            </div>

            {/* Reviews Skeleton */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="h-36 rounded-xl border border-gray-100 bg-gray-100"
                    />
                ))}
            </div>

        </div>
    );
};

export default ProductDetailsSkeleton;
