
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function GET(request, { params }) {
    try {
        const { slug } = params;

        const response = await fetch(
            `${API_URL}/public/products/${encodeURIComponent(slug)}`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );

        const result = await response.json();

        return NextResponse.json(result, {
            status: response.status,
        });
    } catch (error) {
        console.error("Product Details API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Failed to retrieve product details.",
                data: null,
            },
            {
                status: 500,
            }
        );
    }
}
