import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function GET() {
    try {
        const response = await fetch(`${API_URL}/public/categories`, {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        });

        const result = await response.json();

        return NextResponse.json(result, {
            status: response.status,
        });
    } catch (error) {
        console.error("Public Categories API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Failed to retrieve categories.",
                data: null,
            },
            { status: 500 }
        );
    }
}