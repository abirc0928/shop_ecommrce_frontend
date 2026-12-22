"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import LoginLogout from "./LoginLogout";

const Navbar = () => {
    const [cartCount, setCartCount] = useState(0);

    const fetchCartCount = useCallback(async () => {
        try {
            const response = await fetch("/api/cart/items", {
                method: "GET",
                cache: "no-store",
            });

            if (!response.ok) {
                setCartCount(0);
                return;
            }

            const result = await response.json();

            const items = result?.data?.items || [];

            const totalQuantity = items.reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
            );

            setCartCount(items.length);
        } catch (error) {
            console.error("Cart count error:", error);
            setCartCount(0);
        }
    }, []);

    useEffect(() => {
        fetchCartCount();

        window.addEventListener("cart-updated", fetchCartCount);
        window.addEventListener("auth-change", fetchCartCount);

        return () => {
            window.removeEventListener("cart-updated", fetchCartCount);
            window.removeEventListener("auth-change", fetchCartCount);
        };
    }, [fetchCartCount]);

    return (
        <header className="bg-white">
            <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-4 md:h-24 md:px-6 lg:gap-10">

                <button className="md:hidden" aria-label="Menu">
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M3 12h18M3 18h18" />
                    </svg>
                </button>

                <Link href="/" className="font-display text-2xl leading-none md:text-[32px]">
                    SHOP.CO
                </Link>

                <nav className="hidden items-center gap-6 text-base md:flex">
                    <Link href="/products" className="flex items-center gap-1">
                        Shop
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M2 4l4 4 4-4" />
                        </svg>
                    </Link>

                    <Link href="/sale">On Sale</Link>
                    <Link href="/new-arrivals">New Arrivals</Link>
                    <Link href="/brands">Brands</Link>
                </nav>

                <div className="hidden flex-1 items-center gap-3 rounded-full bg-hero px-4 py-3 md:flex">
                    <svg width="20" height="20" fill="none" stroke="#00000066" strokeWidth="2">
                        <circle cx="9" cy="9" r="6" />
                        <path d="M14 14l4 4" />
                    </svg>

                    <input
                        className="w-full bg-transparent outline-none placeholder:text-black/40"
                        placeholder="Search for products..."
                    />
                </div>

                <div className="ml-auto flex items-center gap-3 md:ml-0">

                    <button className="md:hidden" aria-label="Search">
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="7" />
                            <path d="M16 16l5 5" />
                        </svg>
                    </button>

                    {/* Cart */}
                    <Link
                        href="/cart"
                        aria-label={`Shopping cart, ${cartCount} items`}
                        className="relative"
                    >
                        <svg
                            width="24"
                            height="24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M3 4h3l2.5 11h10L21 7H7" />
                            <circle cx="9" cy="19" r="1.3" />
                            <circle cx="18" cy="19" r="1.3" />
                        </svg>

                        {cartCount > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                                {cartCount > 99 ? "99+" : cartCount}
                            </span>
                        )}
                    </Link>

                    <LoginLogout />
                </div>
            </div>
        </header>
    );
};

export default Navbar;