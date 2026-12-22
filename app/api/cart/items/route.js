
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request) {
    try {
        // 1. Get authentication token from HttpOnly cookie
        const token = cookies().get("auth_token")?.value;

        if (!token) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Unauthenticated.",
                },
                { status: 401 }
            );
        }

        // 2. Get request data from frontend
        const body = await request.json();

        // 3. Send request to Laravel API
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/cart/items`,
            {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(body),
                cache: "no-store",
            }
        );

        // 4. Read Laravel response
        const result = await response.json();

        // 5. If token is invalid, delete cookie
        if (response.status === 401) {
            const nextResponse = NextResponse.json(
                result,
                { status: 401 }
            );

            nextResponse.cookies.delete("auth_token");

            return nextResponse;
        }

        // 6. Return Laravel response to frontend
        return NextResponse.json(
            result,
            { status: response.status }
        );

    } catch (error) {
        console.error("Add to cart API error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Unable to add product to cart.",
            },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const token = cookies().get("auth_token")?.value;

        if (!token) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Unauthenticated.",
                },
                { status: 401 }
            );
        }

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/cart/items`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        const result = await response.json();

        if (response.status === 401) {
            const nextResponse = NextResponse.json(result, {
                status: 401,
            });

            nextResponse.cookies.delete("auth_token");

            return nextResponse;
        }

        return NextResponse.json(result, {
            status: response.status,
        });

    } catch (error) {
        console.error("Get cart API error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Unable to retrieve cart.",
            },
            { status: 500 }
        );
    }

}


