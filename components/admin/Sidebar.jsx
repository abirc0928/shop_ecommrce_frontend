"use client"

import React, { useState } from 'react'
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Link from 'next/link';

function Icon({ name, size = 20 }) {
    const common = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
    };

    const paths = {
        dashboard: (
            <>
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
            </>
        ),
        box: (
            <>
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="m3 8 9 5 9-5" />
                <path d="M3 8v9l9 5 9-5V8" />
                <path d="M12 13v9" />
            </>
        ),
        category: (
            <>
                <rect x="3" y="3" width="8" height="8" rx="1" />
                <rect x="13" y="3" width="8" height="8" rx="1" />
                <rect x="3" y="13" width="8" height="8" rx="1" />
                <rect x="13" y="13" width="8" height="8" rx="1" />
            </>
        ),
        cart: (
            <>
                <path d="M3 3h2l2.4 12.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
            </>
        ),
        users: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
        tag: (
            <>
                <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
                <circle cx="7.5" cy="7.5" r="1" />
            </>
        ),
        shield: (
            <>
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),
        chart: (
            <>
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-5 5" />
            </>
        ),
        settings: (
            <>
                <circle cx="12" cy="12" r="3" />
                <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.8Z" />
            </>
        ),
        search: (
            <>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
            </>
        ),
        bell: (
            <>
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
            </>
        ),
        menu: <path d="M4 6h16M4 12h16M4 18h16" />,
        close: <path d="m18 6-12 12M6 6l12 12" />,
        dollar: (
            <>
                <path d="M12 2v20" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </>
        ),
        arrow: <path d="m7 17 10-10M7 7h10v10" />,
    };

    return <svg {...common}>{paths[name] || null}</svg>;
}
const menuItems = [
    { label: "Dashboard", icon: "dashboard", link: "/admin" },
    { label: "Products", icon: "box", link: "/admin/products" },
    { label: "Categories", icon: "category", link: "/admin/categories" },
    { label: "Orders", icon: "cart", link: "/admin/orders" },
    { label: "Customers", icon: "users", link: "/admin/customers" },
    { label: "Coupons", icon: "tag", link: "/admin/coupons" },
];

const managementItems = [
    { label: "Roles & Permissions", icon: "shield" },
    { label: "Reports", icon: "chart" },
    { label: "Settings", icon: "settings" },
];

const Sidebar = () => {
    const router = useRouter();


    const handleLogout = async () => {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Logout failed.");
            }

            window.dispatchEvent(new Event("auth-change"));

            toast.success("Logout successful!");

            router.replace("/login");
            router.refresh();

        } catch (error) {
            toast.error(error.message || "Logout failed.");
        }
    };
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState("Dashboard");
    return (
        <div>
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-black/5 bg-white transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-20 items-center justify-between border-b border-black/5 px-7">
                    <h1 className="text-2xl font-black tracking-tight">
                        SHOP.CO<span className="text-gray-400">.</span>
                    </h1>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <Icon name="close" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-6">

                    <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-gray-400">
                        Main Menu
                    </p>

                    <nav className="space-y-1">
                        {menuItems.map((item) => (
                            <Link
                                href={item?.link}
                                key={item.label}
                                onClick={() => {
                                    setActiveMenu(item.label);
                                    setSidebarOpen(false);
                                }}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${activeMenu === item.label
                                    ? "bg-black text-white"
                                    : "text-gray-500 hover:bg-gray-100 hover:text-black"
                                    }`}
                            >
                                <Icon name={item.icon} size={19} />
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <p className="mb-3 mt-9 px-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-gray-400">
                        Management
                    </p>

                    <nav className="space-y-1">
                        {managementItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => {
                                    setActiveMenu(item.label);
                                    setSidebarOpen(false);
                                }}
                                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${activeMenu === item.label
                                    ? "bg-black text-white"
                                    : "text-gray-500 hover:bg-gray-100 hover:text-black"
                                    }`}
                            >
                                <Icon name={item.icon} size={19} />
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* <div className="border-t border-black/5 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-[#F2F0F1] p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                            AD
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                Admin User
                            </p>
                            <p className="truncate text-xs text-gray-500">
                                admin@shop.co
                            </p>
                        </div>
                    </div>
                </div> */}

                <div className="border-t border-black/5 p-4">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="group flex w-full items-center justify-between rounded-xl bg-[#F2F0F1] px-4 py-3.5 text-sm font-semibold text-gray-600 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
                    >
                        <div className="flex items-center gap-3">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                            >
                                <path d="M10 17l5-5-5-5" />
                                <path d="M15 12H3" />
                                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                            </svg>

                            <span>Logout</span>
                        </div>

                        <span className="text-xs text-gray-400 transition group-hover:text-red-500">
                            Sign out
                        </span>
                    </button>
                </div>

            </aside>

        </div>
    )
}

export default Sidebar
