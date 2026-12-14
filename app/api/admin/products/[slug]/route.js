
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { serverApi } from "@/lib/server-api";

// Get single product by slug
export async function GET(request, { params }) {
    try {
        const { slug } = await params;

        const result = await serverApi(
            `/admin/products/${encodeURIComponent(slug)}`
        );

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to load product.",
                errors: error.errors || null,
            },
            { status: error.status || 500 }
        );
    }
}

// Update product
export async function POST(request, { params }) {
    try {
        const { slug } = await params;

        const formData = await request.formData();

        const result = await serverApi(
            `/admin/products/${encodeURIComponent(slug)}`,
            {
                method: "POST",
                body: formData,
            }
        );

        revalidateTag("admin-products");

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to update product.",
                errors: error.errors || null,
            },
            { status: error.status || 500 }
        );
    }
}

// Delete product
export async function DELETE(request, { params }) {
    try {
        const { slug } = await params;

        const result = await serverApi(
            `/admin/products/${encodeURIComponent(slug)}`,
            {
                method: "DELETE",
            }
        );

        revalidateTag("admin-products");

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to delete product.",
                errors: error.errors || null,
            },
            { status: error.status || 500 }
        );
    }
}
