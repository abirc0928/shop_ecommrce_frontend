
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";


export default function LoginLogout() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const updateAuth = () => {
            const token = localStorage.getItem("auth_token");
            setIsLoggedIn(Boolean(token));
        };

        updateAuth();

        window.addEventListener("auth-change", updateAuth);

        return () => {
            window.removeEventListener("auth-change", updateAuth);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("auth_token");

        window.dispatchEvent(new Event("auth-change"));

        toast.success("Logout successful!");

        router.push("/");
    };

    return (
        <div>
            {isLoggedIn ? (
                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Logout"
                    title="Logout"
                >
                    {/* Logout Icon */}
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
                    {/* Account Icon */}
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
