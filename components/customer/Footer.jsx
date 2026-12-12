import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-soft">

            <div className="mx-auto max-w-[1240px] px-4 pb-8 pt-10 md:px-6 md:pt-8">

                <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">

                    <div className="col-span-2 max-w-[250px] lg:col-span-1">

                        <a href="#" className="font-display text-[28px] leading-none md:text-[32px]">
                            SHOP.CO
                        </a>

                        <p className="mt-4 text-sm text-black/60">
                            We have clothes that suits your style and which you&apos;re proud to wear.
                            From women to men.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white text-xs" aria-label="Twitter">t</a>
                            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-xs font-bold text-white" aria-label="Facebook">f</a>
                            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white text-xs" aria-label="Instagram">in</a>
                            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white text-xs" aria-label="GitHub">gh</a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm tracking-[.15em] md:text-base">COMPANY</h4>
                        <ul className="mt-4 space-y-3 text-sm text-black/60 md:text-base">
                            <li><a href="#">About</a></li>
                            <li><a href="#">Features</a></li>
                            <li><a href="#">Works</a></li>
                            <li><a href="#">Career</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm tracking-[.15em] md:text-base">HELP</h4>
                        <ul className="mt-4 space-y-3 text-sm text-black/60 md:text-base">
                            <li><a href="#">Customer Support</a></li>
                            <li><a href="#">Delivery Details</a></li>
                            <li><a href="#">Terms &amp; Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm tracking-[.15em] md:text-base">FAQ</h4>
                        <ul className="mt-4 space-y-3 text-sm text-black/60 md:text-base">
                            <li><a href="#">Account</a></li>
                            <li><a href="#">Manage Deliveries</a></li>
                            <li><a href="#">Orders</a></li>
                            <li><a href="#">Payments</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm tracking-[.15em] md:text-base">RESOURCES</h4>
                        <ul className="mt-4 space-y-3 text-sm text-black/60 md:text-base">
                            <li><a href="#">Free eBooks</a></li>
                            <li><a href="#">Development Tutorial</a></li>
                            <li><a href="#">How to - Blog</a></li>
                            <li><a href="#">Youtube Playlist</a></li>
                        </ul>
                    </div>

                </div>

                <hr className="mt-10 border-black/10" />

                <div className="mt-5 flex flex-col items-center justify-between gap-4 text-sm text-black/60 md:flex-row">

                    <p>Shop.co &copy; 2000-2023, All Rights Reserved</p>

                    <div className="flex gap-2 text-[11px] font-bold">
                        <span className="rounded-md border border-black/10 bg-white px-3 py-1.5 italic text-blue-800">VISA</span>
                        <span className="rounded-md border border-black/10 bg-white px-3 py-1.5 text-red-500">MC</span>
                        <span className="rounded-md border border-black/10 bg-white px-3 py-1.5 text-blue-600">PayPal</span>
                        <span className="rounded-md border border-black/10 bg-white px-3 py-1.5 text-black">Pay</span>
                        <span className="rounded-md border border-black/10 bg-white px-3 py-1.5 text-black">G Pay</span>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer
