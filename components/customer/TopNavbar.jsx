import React from 'react'

const TopNavbar = () => {
    return (
        <div className="relative bg-black px-8 py-2 text-center text-xs text-white md:text-sm">
            Sign up and get 20% off to your first order.{" "}
            <a href="#" className="font-medium underline">
                Sign Up Now
            </a>

            <button
                className="absolute right-6 top-1/2 hidden -translate-y-1/2 text-lg leading-none md:block"
                aria-label="Close"
            >
                &times;
            </button>
        </div>

    )
}

export default TopNavbar
