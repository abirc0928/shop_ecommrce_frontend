
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const body = await request.json();

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
            {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
                cache: "no-store",
            }
        );

        const result = await response.json();

        if (!response.ok) {
            return NextResponse.json(result, {
                status: response.status,
            });
        }

        const token = result.data?.token;

        if (!token) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Authentication token not found.",
                },
                { status: 500 }
            );
        }

        const { token: _, ...safeData } = result.data;

        const nextResponse = NextResponse.json({
            ...result,
            data: safeData,
        });

        nextResponse.cookies.set("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return nextResponse;

    } catch (error) {
        return NextResponse.json(
            {
                status: false,
                message: "Unable to connect to the server.",
            },
            { status: 500 }
        );
    }
}
