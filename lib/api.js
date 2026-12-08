
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

async function request(endpoint, options = {}) {
    const token =
        typeof window !== "undefined"
            ? localStorage.getItem("auth_token")
            : null;

    const isFormData = options.body instanceof FormData;

    const config = {
        ...options,
        method: options.method || "GET",
        headers: {
            Accept: "application/json",

            ...(!isFormData && {
                "Content-Type": "application/json",
            }),

            ...(token && {
                Authorization: `Bearer ${token}`,
            }),

            ...options.headers,
        },
    };

    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, config);

        const data = await response.json();

        if (!response.ok) {
            throw {
                status: response.status,
                message: data.message || "Something went wrong",
                errors: data.errors || null,
            };
        }

        return data;

    } catch (error) {
        if (error.status) {
            throw error;
        }

        throw {
            status: 0,
            message: "Unable to connect to the server",
        };
    }
}

export const api = {
    get: (endpoint, options = {}) =>
        request(endpoint, {
            ...options,
            method: "GET",
        }),

    post: (endpoint, body, options = {}) =>
        request(endpoint, {
            ...options,
            method: "POST",
            body: body instanceof FormData
                ? body
                : JSON.stringify(body),
        }),

    put: (endpoint, body, options = {}) =>
        request(endpoint, {
            ...options,
            method: "PUT",
            body: body instanceof FormData
                ? body
                : JSON.stringify(body),
        }),

    patch: (endpoint, body, options = {}) =>
        request(endpoint, {
            ...options,
            method: "PATCH",
            body: body instanceof FormData
                ? body
                : JSON.stringify(body),
        }),

    delete: (endpoint, options = {}) =>
        request(endpoint, {
            ...options,
            method: "DELETE",
        }),
};
