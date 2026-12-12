
import "server-only";
import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function serverApi(endpoint, options = {}) {
    const token = cookies().get("auth_token")?.value;

    if (!token) {
        throw {
            status: 401,
            message: "Unauthenticated.",
            errors: null,
        };
    }

    const isFormData =
        typeof FormData !== "undefined" &&
        options.body instanceof FormData;

    const headers = {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        ...(!isFormData && options.body
            ? { "Content-Type": "application/json" }
            : {}),
        ...options.headers,
    };

    let body = options.body;

    if (body && !isFormData && typeof body !== "string") {
        body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            ...options,
            headers,
            body,
            cache: options.cache || "no-store",
        });

        const result =
            response.status === 204 ? null : await response.json();

        if (!response.ok) {
            throw {
                status: response.status,
                message: result?.message || "Something went wrong.",
                errors: result?.errors || null,
            };
        }

        return result;

    } catch (error) {
        if (error.status) {
            throw error;
        }

        throw {
            status: 0,
            message: "Unable to connect to the server.",
            errors: null,
        };
    }
}
