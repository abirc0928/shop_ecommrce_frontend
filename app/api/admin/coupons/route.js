import { NextResponse } from "next/server";
import { serverApi } from "@/lib/server-api";

// Get all coupons
export async function GET(request) {
    try {
        const { search } = new URL(request.url);

        const result = await serverApi(`/admin/coupons${search}`);

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to fetch coupons.",
                errors: error.errors || {},
            },
            {
                status: error.status || 500,
            }
        );
    }
}

// Create coupon
export async function POST(request) {
    try {
        const body = await request.json();

        const result = await serverApi("/admin/coupons", {
            method: "POST",
            body,
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to create coupon.",
                errors: error.errors || {},
            },
            {
                status: error.status || 500,
            }
        );
    }
}