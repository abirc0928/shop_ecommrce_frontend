
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    try {
        const token = cookies().get("auth_token")?.value;

        if (!token) {
            return NextResponse.json({
                authenticated: false,
            });
        }

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
            {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        if (!response.ok) {
            const nextResponse = NextResponse.json({
                authenticated: false,
            });

            nextResponse.cookies.delete("auth_token");

            return nextResponse;
        }

        const result = await response.json();

        return NextResponse.json({
            authenticated: true,
            data: result.data,
        });

    } catch (error) {
        return NextResponse.json(
            {
                authenticated: false,
                message: "Unable to verify authentication.",
            },
            { status: 500 }
        );
    }
}
