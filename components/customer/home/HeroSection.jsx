import React from 'react'

const HeroSection = () => {
    return (
        <section className="bg-hero">
            <div className="mx-auto grid max-w-[1240px] items-center px-4 md:min-h-[663px] md:grid-cols-2 md:px-6">

                <div className="pt-10 md:py-16">
                    <h1 className="font-display text-[40px] leading-[1.02] md:text-[56px] lg:text-[64px]">
                        FIND CLOTHES THAT MATCHES YOUR STYLE
                    </h1>

                    <p className="mt-5 max-w-[545px] text-sm text-black/60 md:mt-8 md:text-base">
                        Browse through our diverse range of meticulously crafted garments,
                        designed to bring out your individuality and cater to your sense of style.
                    </p>

                    <a
                        href="#"
                        className="mt-6 inline-flex w-full justify-center rounded-full bg-black px-14 py-4 font-medium text-white md:mt-8 md:w-auto"
                    >
                        Shop Now
                    </a>

                    <div className="mt-6 flex flex-wrap justify-center gap-y-3 text-center md:mt-12 md:justify-start md:text-left">

                        <div className="px-4 md:pl-0 md:pr-8 md:border-r border-black/10">
                            <p className="text-2xl font-bold leading-none lg:text-[40px]">200+</p>
                            <p className="mt-1 text-xs text-black/60 md:text-base">International Brands</p>
                        </div>

                        <div className="border-black/10 px-4 md:border-r md:px-8">
                            <p className="text-2xl font-bold leading-none lg:text-[40px]">2,000+</p>
                            <p className="mt-1 text-xs text-black/60 md:text-base">High-Quality Products</p>
                        </div>

                        <div className="px-4 md:pl-8">
                            <p className="text-2xl font-bold leading-none lg:text-[40px]">30,000+</p>
                            <p className="mt-1 text-xs text-black/60 md:text-base">Happy Customers</p>
                        </div>

                    </div>
                </div>

                <div className="relative h-[400px] min-h-[400px] self-end md:h-full ">

                    <svg className="absolute right-4 top-6 w-14 md:top-12 md:w-[76px]" viewBox="0 0 24 24">
                        <path
                            d="M12 0c.6 6.5 5 11.4 12 12-7 .6-11.400 5.500-12 12-.6-6.500-5-11.400-12-12C7 11.400 11.400 6.500 12 0z"
                            fill="#000"
                        />
                    </svg>

                    <svg className="absolute left-2 top-1/2 w-9 md:left-0 md:w-12" viewBox="0 0 24 24">
                        <path
                            d="M12 0c.6 6.5 5 11.4 12 12-7 .6-11.400 5.500-12 12-.6-6.500-5-11.400-12-12C7 11.400 11.400 6.500 12 0z"
                            fill="#000"
                        />
                    </svg>

                    <img
                        src="/images/hero.png"
                        alt="Models wearing denim jackets"
                        className="absolute bottom-0 left-1/2 h-full max-w-none -translate-x-1/2 object-contain object-bottom md:left-auto md:right-0 md:translate-x-0"
                    />
                </div>
            </div>
        </section>
    )
}

export default HeroSection
