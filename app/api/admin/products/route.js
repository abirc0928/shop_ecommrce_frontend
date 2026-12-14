
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { serverApi } from "@/lib/server-api";
import { fetchProducts } from "@/lib/product-cache";

// Get all products
export async function GET(request) {
    try {
        const { search } = new URL(request.url);

        const result = await fetchProducts(search);

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Unable to load products.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}

// Create product
export async function POST(request) {
    try {
        const formData = await request.formData();

        const result = await serverApi("/admin/products", {
            method: "POST",
            body: formData,
        });

        revalidateTag("admin-products");

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to create product.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}
