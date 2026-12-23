
import { NextResponse } from "next/server";
import { serverApi } from "@/lib/server-api";

// Apply coupon
export async function POST(request) {
    try {
        const body = await request.json();

        const result = await serverApi("/cart/coupon", {
            method: "POST",
            body,
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to apply coupon.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}

// Remove coupon
export async function DELETE() {
    try {
        const result = await serverApi("/cart/coupon", {
            method: "DELETE",
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: error.message || "Failed to remove coupon.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}
