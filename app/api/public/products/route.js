
import { NextResponse } from "next/server";
import { getCachedPublicProducts } from "@/lib/public-product-cache";

export async function GET(request) {
    try {
        // Frontend থেকে query parameters নেওয়া
        const { searchParams } = new URL(request.url);

        const queryString = searchParams.toString();

        // Cached products retrieve করা
        const result = await getCachedPublicProducts(queryString);

        return NextResponse.json(result);
    } catch (error) {
        console.error("Public Products API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Failed to retrieve products.",
                data: [],
            },
            {
                status: 500,
            }
        );
    }
}
