
"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import FormField from "@/components/auth/FormField";
import { toast } from "react-toastify";

const fields = [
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
];

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const loginData = Object.fromEntries(formData.entries());

            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(loginData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Login failed.");
            }

            const { account_type } = result.data;

            if (!["customer", "admin"].includes(account_type)) {
                throw new Error("Invalid account type.");
            }

            window.dispatchEvent(new Event("auth-change"));

            toast.success("Login successful!");

            // Get redirect URL from query parameter
            const redirectUrl = searchParams.get("redirect");

            // Allow only safe internal paths
            const isSafeRedirect =
                redirectUrl &&
                redirectUrl.startsWith("/") &&
                !redirectUrl.startsWith("//") &&
                !redirectUrl.includes("\\");

            if (account_type === "customer") {
                router.push(isSafeRedirect ? redirectUrl : "/");
            } else {
                router.push("/admin");
            }

        } catch (error) {
            setError(error.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#F2F0F1] px-4 py-12">
            <div className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-sm md:p-10">

                <div className="text-center">
                    <h1 className="font-display text-3xl md:text-4xl">
                        LOGIN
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
                            {...field}
                            required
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
                        {loading ? "LOGGING IN..." : "LOGIN"}
                    </button>
                </form>

                <p className="mt-7 text-center text-sm text-black/60">
                    Don&apos;t have an account?
                    <Link
                        href={
                            searchParams.get("redirect")
                                ? `/register?redirect=${encodeURIComponent(searchParams.get("redirect"))}`
                                : "/register"
                        }
                        className="font-semibold text-black underline"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </main>
    );
}
