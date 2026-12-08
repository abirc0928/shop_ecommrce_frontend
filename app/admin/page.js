
"use client";

import { useState } from "react";

const stats = [
    {
        title: "Total Revenue",
        value: "$45,890",
        change: "+12.5%",
        icon: "dollar",
    },
    {
        title: "Total Orders",
        value: "2,450",
        change: "+8.2%",
        icon: "cart",
    },
    {
        title: "Total Products",
        value: "1,250",
        change: "+4.3%",
        icon: "box",
    },
    {
        title: "Total Customers",
        value: "8,540",
        change: "+10.8%",
        icon: "users",
    },
];

const orders = [
    {
        id: "#ORD-001",
        customer: "Olivia Rhye",
        email: "olivia@example.com",
        date: "Dec 05, 2026",
        amount: "$250.00",
        status: "Delivered",
    },
    {
        id: "#ORD-002",
        customer: "Phoenix Baker",
        email: "phoenix@example.com",
        date: "Dec 04, 2026",
        amount: "$180.00",
        status: "Processing",
    },
    {
        id: "#ORD-003",
        customer: "Lana Steiner",
        email: "lana@example.com",
        date: "Dec 03, 2026",
        amount: "$320.00",
        status: "Pending",
    },
    {
        id: "#ORD-004",
        customer: "Demi Wilkinson",
        email: "demi@example.com",
        date: "Dec 02, 2026",
        amount: "$145.00",
        status: "Cancelled",
    },
    {
        id: "#ORD-005",
        customer: "Candice Wu",
        email: "candice@example.com",
        date: "Dec 01, 2026",
        amount: "$420.00",
        status: "Delivered",
    },
];

const products = [
    {
        name: "Gradient Graphic T-shirt",
        category: "T-shirts",
        price: "$145.00",
        sold: 320,
        image: "https://placehold.co/80x80/F2F0F1/000000?text=01",
    },
    {
        name: "Polo with Tipping Details",
        category: "Polos",
        price: "$180.00",
        sold: 280,
        image: "https://placehold.co/80x80/F2F0F1/000000?text=02",
    },
    {
        name: "Black Striped T-shirt",
        category: "T-shirts",
        price: "$120.00",
        sold: 240,
        image: "https://placehold.co/80x80/F2F0F1/000000?text=03",
    },
];

const salesData = [
    { month: "Jan", value: 45 },
    { month: "Feb", value: 65 },
    { month: "Mar", value: 50 },
    { month: "Apr", value: 80 },
    { month: "May", value: 60 },
    { month: "Jun", value: 90 },
    { month: "Jul", value: 70 },
    { month: "Aug", value: 85 },
    { month: "Sep", value: 55 },
    { month: "Oct", value: 75 },
    { month: "Nov", value: 65 },
    { month: "Dec", value: 100 },
];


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

function StatusBadge({ status }) {
    const styles = {
        Delivered: "bg-green-50 text-green-700",
        Processing: "bg-blue-50 text-blue-700",
        Pending: "bg-yellow-50 text-yellow-700",
        Cancelled: "bg-red-50 text-red-700",
    };

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${styles[status] || "bg-gray-100 text-gray-700"}`}
        >
            {status}
        </span>
    );
}

export default function AdminDashboard() {


    return (
        <>

            {/* Main Content */}
           

                {/* Topbar */}
       

                {/* Dashboard Content */}
                <main className="space-y-6 p-4 md:p-8">

                    {/* Page Heading */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">
                                Dashboard Overview
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Monitor your store performance and activity.
                            </p>
                        </div>

                        <button className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/80">
                            + Add Product
                        </button>
                    </div>

                    {/* Stats Cards */}
                    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.title}
                                className="rounded-2xl bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.title}
                                    </p>
                                    <div className="rounded-xl bg-[#F2F0F1] p-2.5">
                                        <Icon name={stat.icon} size={20} />
                                    </div>
                                </div>

                                <div className="mt-5 flex items-end justify-between gap-2">
                                    <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                                        {stat.value}
                                    </h3>
                                    <span className="mb-1 flex items-center gap-1 text-xs font-semibold text-green-600">
                                        <Icon name="arrow" size={13} />
                                        {stat.change}
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-gray-400">
                                    Compared to last month
                                </p>
                            </div>
                        ))}
                    </section>

                    {/* Sales Chart and Order Summary */}
                    <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                        {/* Sales Chart */}
                        <div className="rounded-2xl bg-white p-5 shadow-sm md:p-6 xl:col-span-2">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-lg font-bold">
                                        Sales Overview
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-400">
                                        Monthly revenue performance
                                    </p>
                                </div>

                                <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none">
                                    <option>2026</option>
                                    <option>2025</option>
                                </select>
                            </div>

                            <div className="mt-8 flex h-[230px] gap-3">
                                <div className="flex flex-col justify-between pb-6 text-xs text-gray-400">
                                    <span>$10k</span>
                                    <span>$7.5k</span>
                                    <span>$5k</span>
                                    <span>$2.5k</span>
                                    <span>$0</span>
                                </div>

                                <div className="relative flex flex-1 items-end justify-between gap-2 border-b border-gray-100 pb-0">
                                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-6">
                                        {[1, 2, 3, 4].map((line) => (
                                            <div
                                                key={line}
                                                className="border-t border-dashed border-gray-100"
                                            />
                                        ))}
                                    </div>

                                    {salesData.map((item) => (
                                        <div
                                            key={item.month}
                                            className="relative z-10 flex h-full flex-1 flex-col items-center justify-end gap-2"
                                        >
                                            <div
                                                className="w-full max-w-[30px] rounded-t-md bg-black transition hover:bg-gray-500"
                                                style={{ height: `${item.value * 0.78}%` }}
                                                title={`${item.month}: ${item.value}%`}
                                            />
                                            <span className="text-[10px] text-gray-400 md:text-xs">
                                                {item.month}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="rounded-2xl bg-white p-5 shadow-sm md:p-6">
                            <h3 className="text-lg font-bold">
                                Order Summary
                            </h3>
                            <p className="mt-1 text-sm text-gray-400">
                                Current order status
                            </p>

                            <div className="mt-8 flex items-center justify-center">
                                <div className="flex h-44 w-44 items-center justify-center rounded-full border-[18px] border-black relative">
                                    <div className="absolute inset-[-18px] rounded-full border-[18px] border-transparent border-t-gray-300 border-r-gray-300 rotate-45" />
                                    <div className="text-center">
                                        <p className="text-3xl font-bold">2,450</p>
                                        <p className="text-xs text-gray-400">
                                            Total Orders
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                {[
                                    { label: "Delivered", value: "1,540", color: "bg-black" },
                                    { label: "Processing", value: "580", color: "bg-gray-400" },
                                    { label: "Pending", value: "230", color: "bg-gray-200" },
                                    { label: "Cancelled", value: "100", color: "bg-red-400" },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex items-center justify-between text-sm"
                                    >
                                        <div className="flex items-center gap-2 text-gray-500">
                                            <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                                            {item.label}
                                        </div>
                                        <span className="font-semibold">
                                            {item.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Recent Orders */}
                    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3 p-5 md:p-6">
                            <div>
                                <h3 className="text-lg font-bold">
                                    Recent Orders
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">
                                    Latest customer orders
                                </p>
                            </div>

                            <button className="text-sm font-semibold underline underline-offset-4">
                                View All
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[750px] text-left">
                                <thead className="bg-[#F9F9F9] text-xs uppercase tracking-wide text-gray-400">
                                    <tr>
                                        <th className="px-6 py-4 font-medium">Order ID</th>
                                        <th className="px-6 py-4 font-medium">Customer</th>
                                        <th className="px-6 py-4 font-medium">Date</th>
                                        <th className="px-6 py-4 font-medium">Amount</th>
                                        <th className="px-6 py-4 font-medium">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {orders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 text-sm font-semibold">
                                                {order.id}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-medium">
                                                    {order.customer}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-400">
                                                    {order.email}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {order.date}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold">
                                                {order.amount}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={order.status} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Top Selling Products */}
                    <section className="rounded-2xl bg-white p-5 shadow-sm md:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-bold">
                                    Top Selling Products
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">
                                    Your most popular products
                                </p>
                            </div>

                            <button className="text-sm font-semibold underline underline-offset-4">
                                View All
                            </button>
                        </div>

                        <div className="mt-6 space-y-4">
                            {products.map((product, index) => (
                                <div
                                    key={product.name}
                                    className="flex flex-wrap items-center gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                                >
                                    <span className="w-5 text-sm font-semibold text-gray-400">
                                        0{index + 1}
                                    </span>

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-14 w-14 rounded-xl object-cover"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold">
                                            {product.name}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            {product.category}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-sm font-bold">
                                            {product.price}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            {product.sold} sold
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <footer className="pb-4 pt-2 text-center text-xs text-gray-400">
                        © 2026 SHOP.CO Admin Panel. All rights reserved.
                    </footer>

                </main>
            
        </>
    );
}
