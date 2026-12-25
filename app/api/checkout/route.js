
import { NextResponse } from "next/server";
import { serverApi } from "@/lib/server-api";

export async function POST(request) {
    try {
        // Checkout form থেকে data গ্রহণ
        const body = await request.json();

        // Laravel Checkout API-তে request পাঠানো
        const result = await serverApi("/checkout", {
            method: "POST",
            body,
        });

        // Laravel-এর response frontend-এ পাঠানো
        return NextResponse.json(result);
    } catch (error) {
        console.error("Checkout API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: error.message || "Checkout failed.",
                errors: error.errors || null,
            },
            {
                status: error.status || 500,
            }
        );
    }
}
