
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

const ProductSort = ({ value = "latest", onChange }) => {
    const handleChange = (e) => {
        onChange?.(e.target.value);
    };

    return (
        <div className="flex items-center gap-2">
            <label
                htmlFor="product-sort"
                className="hidden text-sm text-gray-500 sm:block"
            >
                Sort by:
            </label>

            <div className="relative">
                <select
                    id="product-sort"
                    value={value}
                    onChange={handleChange}
                    className="h-10 appearance-none rounded-full border-0 bg-gray-100 py-2 pl-4 pr-9 text-sm font-medium text-gray-900 outline-none focus:ring-2 focus:ring-gray-300"
                >
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="name_asc">Name: A to Z</option>
                    <option value="name_desc">Name: Z to A</option>
                </select>

                <FontAwesomeIcon
                    icon={faChevronDown}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500"
                />
            </div>
        </div>
    );
};

export default ProductSort;
