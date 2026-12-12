import React from 'react'
const reviews = [
    {
        name: "Sarah M.",
        review:
            "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
    },
    {
        name: "Alex K.",
        review:
            "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
    },
    {
        name: "James L.",
        review:
            "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
    },
    {
        name: "Moose",
        review:
            "As someone who's always on the lookout for unique fashion pieces, the clothes here are stylish, comfortable and well made.",
    },
];

const Reviews = () => {
    return (
        <section className="mt-14 overflow-hidden md:mt-20">

            <div className="mx-auto flex max-w-[1240px] items-end justify-between px-4 md:px-6">
                <h2 className="font-display text-[32px] md:text-5xl">
                    OUR HAPPY CUSTOMERS
                </h2>

                <div className="flex gap-4 text-2xl">
                    <button aria-label="Previous">&larr;</button>
                    <button aria-label="Next">&rarr;</button>
                </div>
            </div>

            <div className="no-scrollbar mt-6 flex snap-x gap-4 overflow-x-auto px-4 md:mt-10 md:gap-5 md:px-[max(24px,calc((100vw-1240px)/2+24px))]">

                {reviews.map((review) => (
                    <article
                        key={review.name}
                        className="w-[calc(100%-32px)] shrink-0 snap-start rounded-[20px] border border-black/10 p-6 md:w-[400px] md:p-8"
                    >
                        <div className="text-xl tracking-widest text-amber-400">
                            ★★★★★
                        </div>

                        <p className="mt-3 flex items-center gap-1 text-lg font-bold">
                            {review.name}
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[11px] text-white">
                                ✓
                            </span>
                        </p>

                        <p className="mt-2 text-black/60">
                            &quot;{review.review}&quot;
                        </p>
                    </article>
                ))}

            </div>
        </section>
    )
}

export default Reviews
