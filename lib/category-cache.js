
import "server-only";

import { cookies } from "next/headers";
import { unstable_cache } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const getCachedCategories = unstable_cache(
    async (token, search) => {
        const response = await fetch(
            `${BASE_URL}/admin/categories${search}`,
            {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        const result = await response.json();

        if (!response.ok) {
            const error = new Error(
                result.message || "Failed to load categories."
            );

            error.status = response.status;

            throw error;
        }

        return result;
    },
    ["admin-categories"],
    {
        revalidate: 60,
        tags: ["admin-categories"],
    }
);

export async function fetchCategories(search) {
    const token = cookies().get("auth_token")?.value;

    if (!token) {
        const error = new Error("Unauthenticated.");
        error.status = 401;
        throw error;
    }

    return getCachedCategories(token, search);
}
