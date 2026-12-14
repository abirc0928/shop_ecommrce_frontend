
import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import { serverApi } from "@/lib/server-api";
import ProductDetailsContent from "@/components/admin/products/ProductDetailsContent";

const ProductDetailsPage = async ({ params }) => {

    const { slug } = params;
    
    let product;

    try {
        const result = await serverApi(
            `/admin/products/${encodeURIComponent(slug)}`
        );

        product = result.data;
    } catch (error) {
        if (error.status === 404) {
            notFound();
        }

        return (
            <div className="rounded-xl border border-red-100 bg-red-50 p-6 text-center">
                <p className="text-sm font-medium text-red-600">
                    {error.message || "Failed to load product details."}
                </p>

                <Link
                    href="/admin/products"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black"
                >
                    <FontAwesomeIcon
                        icon={faArrowLeft}
                        className="h-4 w-4"
                    />
                    Back to Products
                </Link>
            </div>
        );
    }

    if (!product) {
        notFound();
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <ProductDetailsContent product={product} />
        </div>
    )
};

export default ProductDetailsPage;
