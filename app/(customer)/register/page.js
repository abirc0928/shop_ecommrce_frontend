
"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import FormField from "@/components/auth/FormField";
import { api } from "@/lib/api";
import { toast } from "react-toastify";

const fields = [
    {
        label: "Full Name",
        name: "name",
        placeholder: "Enter your full name",
    },
    {
        label: "Email Address",
        name: "email",
        type: "email",
        placeholder: "Enter your email",
    },
    {
        label: "Password",
        name: "password",
        type: "password",
        placeholder: "Enter your password",
    },
    {
        label: "Confirm Password",
        name: "password_confirmation",
        type: "password",
        placeholder: "Confirm your password",
    },
];

export default function RegisterPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Get redirect URL
    const redirectUrl = searchParams.get("redirect");

    // Allow only safe internal paths
    const safeRedirect =
        redirectUrl &&
            redirectUrl.startsWith("/") &&
            !redirectUrl.startsWith("//") &&
            !redirectUrl.includes("\\")
            ? redirectUrl
            : null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const regData = Object.fromEntries(formData.entries());

            const response = await api.post("/auth/register", regData);

            if (response.status) {
                toast.success("Account created successfully!");

                // Redirect to login while preserving destination
                const loginUrl = safeRedirect
                    ? `/login?redirect=${encodeURIComponent(safeRedirect)}`
                    : "/login";

                router.push(loginUrl);
            } else {
                throw new Error(
                    response.message || "Unable to create account."
                );
            }

        } catch (error) {
            setError(
                error.message || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#F2F0F1] px-4 py-12">
            <div className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-sm md:p-10">

                <div className="text-center">
                    <h1 className="font-display text-3xl md:text-4xl">
                        CREATE ACCOUNT
                    </h1>

                    <p className="mt-3 text-sm text-black/60">
                        Join SHOP.CO and discover your style
                    </p>
                </div>

                <form
                    className="mt-8 space-y-5"
                    onSubmit={handleSubmit}
                >
                    {fields.map((field) => (
                        <FormField
                            key={field.name}
                            required
                            {...field}
                        />
                    ))}

                    {error && (
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-full bg-black py-4 font-medium text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "CREATING..." : "CREATE ACCOUNT"}
                    </button>
                </form>

                <p className="mt-7 text-center text-sm text-black/60">
                    Already have an account?{" "}

                    <Link
                        href={
                            safeRedirect
                                ? `/login?redirect=${encodeURIComponent(safeRedirect)}`
                                : "/login"
                        }
                        className="font-semibold text-black underline"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </main>
    );
}
