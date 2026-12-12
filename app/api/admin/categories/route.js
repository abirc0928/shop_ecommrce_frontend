
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { serverApi } from "@/lib/server-api";
import { fetchCategories } from "@/lib/category-cache";

export async function GET(request) {
    try {
        const { search } = new URL(request.url);

        const result = await fetchCategories(search);

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Unable to load categories.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}

export async function POST(request) {
    try {
        const formData = await request.formData();

        const result = await serverApi("/admin/categories", {
            method: "POST",
            body: formData,
        });

        revalidateTag("admin-categories");

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to create category.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}
