import { NextResponse } from "next/server";
import { serverApi } from "@/lib/server-api";

// Get single coupon
export async function GET(request, { params }) {
    try {
        const { id } = params;

        const result = await serverApi(`/admin/coupons/${id}`);

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to fetch coupon.",
                errors: error.errors || {},
            },
            { status: error.status || 500 }
        );
    }
}

// Update coupon
export async function PATCH(request, { params }) {
    try {
        const { id } = params;
        const body = await request.json();

        const result = await serverApi(`/admin/coupons/${id}`, {
            method: "PATCH",
            body,
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to update coupon.",
                errors: error.errors || {},
            },
            { status: error.status || 500 }
        );
    }
}

// Delete coupon
export async function DELETE(request, { params }) {
    try {
        const { id } = params;

        const result = await serverApi(`/admin/coupons/${id}`, {
            method: "DELETE",
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to delete coupon.",
                errors: error.errors || {},
            },
            { status: error.status || 500 }
        );
    }
}