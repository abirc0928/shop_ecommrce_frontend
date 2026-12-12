
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AdminAuthGuard = ({ children }) => {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        let active = true;

        const checkAdmin = async () => {
            try {
                const response = await fetch("/api/auth/me", {
                    cache: "no-store",
                });

                const result = await response.json();

                if (!result.authenticated) {
                    router.replace("/login");
                    return;
                }

                const roles = result.data?.roles || [];

                if (!roles.includes("admin")) {
                    router.replace("/");
                    return;
                }

                if (active) {
                    setAuthorized(true);
                }
            } catch (error) {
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
