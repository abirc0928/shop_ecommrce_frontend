
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faChevronDown,
    faSliders,
} from "@fortawesome/free-solid-svg-icons";

const ProductFilters = ({ onApplyFilters, categories = [] }) => {
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");

    const handleApply = () => {
        onApplyFilters?.({
            category_id: categoryId,
            min_price: minPrice,
            max_price: maxPrice,
        });
    };

    const handleReset = () => {
        setCategoryId("");
        setMinPrice("");
        setMaxPrice("");

        onApplyFilters?.({
            category_id: "",
            min_price: "",
            max_price: "",
        });
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5">

            {/* Filter Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-5">
                <h2 className="text-xl font-bold text-gray-900">
                    Filters
                </h2>

                <FontAwesomeIcon
                    icon={faSliders}
                    className="text-gray-500"
                />
            </div>

            {/* Category Filter */}
            <div className="border-b border-gray-200 py-5">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">
                        Category
                    </h3>

                    <FontAwesomeIcon
                        icon={faChevronDown}
                        className="text-xs text-gray-500"
                    />
                </div>

                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-black"
                >
                    <option value="">All Categories</option>

                    {categories.map((category) => (
                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                            {category.parent
                                ? ` (${category.parent.name})`
                                : ""}
                        </option>
                    ))}
                </select>
            </div>

            {/* Price Filter */}
            <div className="border-b border-gray-200 py-5">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">
                        Price
                    </h3>

                    <FontAwesomeIcon
                        icon={faChevronDown}
                        className="text-xs text-gray-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label
                            htmlFor="min-price"
                            className="mb-2 block text-xs text-gray-500"
                        >
                            Minimum
                        </label>

                        <input
                            id="min-price"
                            type="number"
                            min="0"
                            placeholder="Min price"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-black"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="max-price"
                            className="mb-2 block text-xs text-gray-500"
                        >
                            Maximum
                        </label>

                        <input
                            id="max-price"
                            type="number"
                            min="0"
                            placeholder="Max price"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-black"
                        />
                    </div>
                </div>
            </div>

            {/* Future Filters */}
            {/* <div className="border-b border-gray-200 py-5">
                <h3 className="font-semibold text-gray-900">
                    Colors
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                    Coming soon
                </p>
            </div>

            <div className="border-b border-gray-200 py-5">
                <h3 className="font-semibold text-gray-900">
                    Size
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                    Coming soon
                </p>
            </div> */}

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-5">
                <button
                    type="button"
                    onClick={handleApply}
                    className="h-11 w-full rounded-full bg-black text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                    Apply Filter
                </button>

                <button
                    type="button"
                    onClick={handleReset}
                    className="h-10 w-full rounded-full border border-gray-200 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    Reset Filters
                </button>
            </div>

        </div>
    );
};

export default ProductFilters;
