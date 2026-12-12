
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function LoginLogout() {

    console.log("LoginLogout component rendered");
    const router = useRouter();

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [checking, setChecking] = useState(true);

    const requestId = useRef(0);

    useEffect(() => {
        let active = true;

        const updateAuth = async () => {
            const currentRequest = ++requestId.current;

            try {
                const response = await fetch("/api/auth/me", {
                    cache: "no-store",
                });

                const result = await response.json();
                console.log("Auth API Response:", result);
                console.log("Authenticated:", result.authenticated);


                if (active && currentRequest === requestId.current) {
                    setIsLoggedIn(result.authenticated === true);
                }
            } catch (error) {
                if (active && currentRequest === requestId.current) {
                    setIsLoggedIn(false);
                }
            } finally {
                if (active && currentRequest === requestId.current) {
                    setChecking(false);
                }
            }
        };

        updateAuth();

        window.addEventListener("auth-change", updateAuth);

        return () => {
            active = false;
            window.removeEventListener("auth-change", updateAuth);
        };
    }, []);

    const handleLogout = async () => {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Logout failed.");
            }

            setIsLoggedIn(false);

            window.dispatchEvent(new Event("auth-change"));

            toast.success("Logout successful!");

            router.push("/");
            router.refresh();
        } catch (error) {
            toast.error(error.message || "Logout failed.");
        }
    };

    if (checking) {
        return null;
    }

    return (
        <div>
            {isLoggedIn ? (
                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Logout"
                    title="Logout"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M10 17l5-5-5-5" />
                        <path d="M15 12H3" />
                        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                    </svg>
                </button>
            ) : (
                <Link href="/login" aria-label="Account" scroll={false}>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="10" r="3" />
                        <path d="M6 19c2-3 10-3 12 0" />
                    </svg>
                </Link>
            )}
        </div>
    );
}
