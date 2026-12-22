
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function forwardRequest(request, item, method) {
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

        const headers = {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
        };

        const options = {
            method,
            headers,
            cache: "no-store",
        };

        if (method === "PATCH") {
            const body = await request.json();

            headers["Content-Type"] = "application/json";
            options.body = JSON.stringify(body);
        }

        const response = await fetch(
            `${API_URL}/cart/items/${item}`,
            options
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
        console.error(`Cart ${method} Error:`, error);

        return NextResponse.json(
            {
                status: false,
                message: "Something went wrong.",
            },
            { status: 500 }
        );
    }
}

export async function PATCH(request, { params }) {
    return forwardRequest(request, params.item, "PATCH");
}

export async function DELETE(request, { params }) {
    return forwardRequest(request, params.item, "DELETE");
}
