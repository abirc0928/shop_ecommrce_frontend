
import { unstable_cache } from "next/cache";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getCachedPublicProducts = unstable_cache(
    async (queryString) => {
        const response = await fetch(
            `${API_URL}/public/products?${queryString}`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );

        if (!response.ok) {
            throw new Error("Failed to fetch public products.");
        }

        return response.json();
    },
    ["public-products"],
    {
        revalidate: 60,
        tags: ["public-products"],
    }
);
