
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
    try {
        const token = cookies().get("auth_token")?.value;

        if (!token) {
            return NextResponse.json({
                status: true,
                message: "Already logged out.",
            });
        }

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
            {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        if (response.status >= 500) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Server error. Please try again.",
                },
                { status: 502 }
            );
        }

        const nextResponse = NextResponse.json({
            status: true,
            message: "Logout successful.",
        });

        nextResponse.cookies.delete("auth_token");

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
