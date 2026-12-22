
"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/customer/storefront/products/ProductCard";

const RelatedProducts = ({ currentProduct }) => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        const fetchRelatedProducts = async () => {
            try {
                setIsLoading(true);
                setProducts([]);

                if (!currentProduct?.category_id) {
                    setIsLoading(false);
                    return;
                }

                const params = new URLSearchParams({
                    category_id: String(currentProduct.category_id),
                    per_page: "10",
                    sort: "latest",
                });

                const response = await fetch(
                    `/api/public/products?${params.toString()}`,
                    {
                        headers: {
                            Accept: "application/json",
                        },
                        signal: controller.signal,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Failed to load related products."
                    );
                }

                const relatedProducts = (result.data || [])
                    .filter(
                        (product) => product.id !== currentProduct.id
                    )
                    .slice(0, 4);

                setProducts(relatedProducts);

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Related Products Error:", error);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchRelatedProducts();

        return () => controller.abort();

    }, [currentProduct?.id, currentProduct?.category_id]);

    if (!isLoading && products.length === 0) {
        return null;
    }

    return (
        <section className="mt-20">

            <h2 className="mb-8 text-center text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                You Might Also Like
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">

                {isLoading
                    ? Array.from({ length: 4 }).map((_, index) => (
                        <ProductCard
                            key={index}
                            isLoading={true}
                        />
                    ))
                    : products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

            </div>

        </section>
    );
};

export default RelatedProducts;
