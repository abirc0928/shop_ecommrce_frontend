
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { serverApi } from "@/lib/server-api";

export async function GET(request, { params }) {
    try {
        const result = await serverApi(
            `/admin/categories/${params.id}`
        );

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to load category.",
                errors: error.errors || null,
            },
            { status: error.status || 500 }
        );
    }
}

export async function POST(request, { params }) {
    try {
        const formData = await request.formData();

        const result = await serverApi(
            `/admin/categories/${params.id}`,
            {
                method: "POST",
                body: formData,
            }
        );

        revalidateTag("admin-categories");

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to update category.",
                errors: error.errors || null,
            },
            { status: error.status || 500 }
        );
    }
}

export async function DELETE(request, { params }) {
    try {
        const result = await serverApi(
            `/admin/categories/${params.id}`,
            {
                method: "DELETE",
            }
        );

        revalidateTag("admin-categories");

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to delete category.",
                errors: error.errors || null,
            },
            { status: error.status || 500 }
        );
    }
}
