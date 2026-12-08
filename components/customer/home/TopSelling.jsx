import React from 'react'
const topSelling = [
    { name: "Vertical Striped Shirt", rating: "5.0/5", price: "$212", oldPrice: "$232", discount: "-20%", image: "/images/top-1.png" },
    { name: "Courage Graphic T-shirt", rating: "4.0/5", price: "$145", image: "/images/top-2.png" },
    { name: "Loose Fit Bermuda Shorts", rating: "3.0/5", price: "$80", image: "/images/top-3.png" },
    { name: "Faded Skinny Jeans", rating: "4.5/5", price: "$210", image: "/images/top-4.png" },
];
const TopSelling = () => {
    return (
        <section className="mx-auto max-w-[1240px] px-4 pt-12 md:px-6 md:pt-16">

            <h2 className="text-center font-display text-[32px] md:text-5xl">
                TOP SELLING
            </h2>

            <div className="no-scrollbar -mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:mt-14 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">

                {topSelling.map((product) => (
                    <a
                        href="#"
                        key={product.name}
                        className="w-[200px] shrink-0 snap-start md:w-auto"
                    >
                        <div className="aspect-square overflow-hidden rounded-[20px] bg-soft">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <h3 className="mt-3 text-base font-bold md:mt-4 md:text-xl">
                            {product.name}
                        </h3>

                        <p className="mt-1 flex items-center gap-3 text-sm">
                            <span className="tracking-widest text-amber-400">★★★★★</span>
                            {product.rating}
                        </p>

                        <p className="mt-1 flex items-center gap-2 text-2xl font-bold">
                            {product.price}

                            {product.oldPrice && (
                                <>
                                    <s className="text-black/40">{product.oldPrice}</s>
                                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-500">
                                        {product.discount}
                                    </span>
                                </>
                            )}
                        </p>
                    </a>
                ))}

            </div>

            <div className="mt-8 flex justify-center">
                <a
                    href="#"
                    className="w-full rounded-full border border-black/10 px-16 py-3.5 text-center font-medium transition hover:bg-black hover:text-white md:w-auto"
                >
                    View All
                </a>
            </div>
        </section>
    )
}

export default TopSelling
