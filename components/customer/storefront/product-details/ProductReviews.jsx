
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faStar,
    faEllipsis,
    faCheckCircle,
    faPen,
    faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

const mockReviews = [
    {
        id: 1,
        name: "Alex M.",
        rating: 5,
        date: "August 14, 2026",
        comment:
            "The fabric quality is excellent and the design looks exactly like the pictures. Really happy with this purchase!",
        verified: true,
    },
    {
        id: 2,
        name: "Sarah K.",
        rating: 4,
        date: "August 10, 2026",
        comment:
            "Great product and comfortable to wear. The fitting is also perfect. Definitely recommended!",
        verified: true,
    },
    {
        id: 3,
        name: "James L.",
        rating: 5,
        date: "August 05, 2026",
        comment:
            "Amazing quality for the price. I love the material and the overall design.",
        verified: true,
    },
    {
        id: 4,
        name: "Emily R.",
        rating: 4,
        date: "July 28, 2026",
        comment:
            "Very comfortable and stylish. Delivery was also smooth. Would purchase again.",
        verified: true,
    },
    {
        id: 5,
        name: "Michael B.",
        rating: 5,
        date: "July 20, 2026",
        comment:
            "Excellent product. The color and fitting are just what I expected.",
        verified: true,
    },
    {
        id: 6,
        name: "Olivia T.",
        rating: 3,
        date: "July 15, 2026",
        comment:
            "The product is good, although I expected slightly thicker fabric.",
        verified: true,
    },
];

const ProductReviews = ({ product }) => {
    const [visibleCount, setVisibleCount] = useState(4);
    const [sortBy, setSortBy] = useState("latest");
    const [selectedRating, setSelectedRating] = useState("all");

    const filteredReviews = mockReviews
        .filter((review) => {
            return (
                selectedRating === "all" ||
                review.rating === Number(selectedRating)
            );
        })
        .sort((a, b) => {
            if (sortBy === "highest") {
                return b.rating - a.rating;
            }

            if (sortBy === "lowest") {
                return a.rating - b.rating;
            }

            return b.id - a.id;
        });

    const visibleReviews = filteredReviews.slice(0, visibleCount);

    return (
        <section className="mt-14">

            {/* Review Header */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">
                        All Reviews
                        <span className="ml-2 text-gray-400">
                            ({filteredReviews.length})
                        </span>
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Customer feedback for {product.name}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <select
                        value={selectedRating}
                        onChange={(e) => {
                            setSelectedRating(e.target.value);
                            setVisibleCount(4);
                        }}
                        className="rounded-full bg-gray-100 px-4 py-3 text-sm outline-none"
                    >
                        <option value="all">All Ratings</option>
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="2">2 Stars</option>
                        <option value="1">1 Star</option>
                    </select>

                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none rounded-full bg-gray-100 py-3 pl-4 pr-9 text-sm outline-none"
                        >
                            <option value="latest">Latest</option>
                            <option value="highest">Highest Rating</option>
                            <option value="lowest">Lowest Rating</option>
                        </select>

                        <FontAwesomeIcon
                            icon={faChevronDown}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => alert("Review submission will be implemented later.")}
                        className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
                    >
                        <FontAwesomeIcon icon={faPen} />
                        Write a Review
                    </button>
                </div>
            </div>

            {/* Review Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {visibleReviews.map((review) => (
                    <div
                        key={review.id}
                        className="rounded-2xl border border-gray-200 p-5"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <div className="flex gap-1 text-yellow-400">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FontAwesomeIcon
                                        key={star}
                                        icon={faStar}
                                        className={
                                            star <= review.rating
                                                ? ""
                                                : "text-gray-200"
                                        }
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                aria-label="Review options"
                                className="text-gray-400 hover:text-black"
                            >
                                <FontAwesomeIcon icon={faEllipsis} />
                            </button>
                        </div>

                        <div className="mb-3 flex items-center gap-2">
                            <h3 className="font-semibold">
                                {review.name}
                            </h3>

                            {review.verified && (
                                <FontAwesomeIcon
                                    icon={faCheckCircle}
                                    className="text-green-600"
                                    title="Verified customer"
                                />
                            )}
                        </div>

                        <p className="mb-4 text-sm leading-6 text-gray-600">
                            {review.comment}
                        </p>

                        <p className="text-xs font-medium text-gray-400">
                            Posted on {review.date}
                        </p>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {visibleReviews.length === 0 && (
                <p className="py-10 text-center text-gray-500">
                    No reviews found for this rating.
                </p>
            )}

            {/* Load More */}
            {visibleCount < filteredReviews.length && (
                <div className="mt-8 text-center">
                    <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 2)}
                        className="rounded-full border border-gray-300 px-8 py-3 text-sm font-semibold hover:bg-gray-100"
                    >
                        Load More Reviews
                    </button>
                </div>
            )}

        </section>
    );
};

export default ProductReviews;
