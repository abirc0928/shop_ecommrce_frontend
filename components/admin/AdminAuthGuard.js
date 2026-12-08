
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

const AdminAuthGuard = ({ children }) => {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        let active = true;

        const checkAdmin = async () => {
            const token = localStorage.getItem("auth_token");

            if (!token) {
                router.replace("/login");
                return;
            }

            try {
                const response = await api.get("/auth/me");

                const roles = response.data?.roles || [];

                if (!roles.includes("admin")) {
                    router.replace("/");
                    return;
                }

                if (active) {
                    setAuthorized(true);
                }
            } catch (error) {
                localStorage.removeItem("auth_token");
                window.dispatchEvent(new Event("auth-change"));
                router.replace("/login");
            }
        };

        checkAdmin();

        return () => {
            active = false;
        };
    }, [router]);

    if (!authorized) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-sm text-gray-500">
                    Verifying admin access...
                </p>
            </div>
        );
    }

    return children;
};

export default AdminAuthGuard;
