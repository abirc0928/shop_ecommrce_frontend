
"use client";

import { useEffect, useState } from "react";

import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import ProductGallery from "./ProductGallery";
import ProductInformation from "./ProductInformation";
import ProductTabs from "./ProductTabs";
import ProductReviews from "./ProductReviews";
import RelatedProducts from "./RelatedProducts";

const ProductDetails = ({ slug }) => {
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                setIsLoading(true);
                setError("");

                const response = await fetch(
                    `/api/public/products/${encodeURIComponent(slug)}`,
                    {
                        method: "GET",
                        headers: {
                            Accept: "application/json",
                        },
                        signal: controller.signal,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Failed to load product."
                    );
                }

                setProduct(result.data);
            } catch (error) {
                if (error.name === "AbortError") return;

                setError(error.message || "Something went wrong.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchProduct();

        return () => controller.abort();
    }, [slug]);

    if (isLoading) {
        return <ProductDetailsSkeleton />;
    }

    if (error || !product) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-900">
                    Product Not Found
                </h2>

                <p className="mt-2 text-gray-500">
                    {error || "This product is unavailable."}
                </p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
                <ProductGallery product={product} />

                <ProductInformation product={product} />
            </div>

            <ProductTabs product={product} />

            <ProductReviews product={product} />

            <RelatedProducts currentProduct={product} />
        </div>
    );
};

export default ProductDetails;
