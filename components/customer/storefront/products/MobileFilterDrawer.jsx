
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import ProductFilters from "./ProductFilters";

const MobileFilterDrawer = ({
    isOpen,
    onClose,
    onApplyFilters,
    categories = [],
}) => {
    if (!isOpen) return null;

    const handleApplyFilters = (filters) => {
        onApplyFilters(filters);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5 animate-in slide-in-from-bottom duration-300">

                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-gray-900">
                        Filters
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100"
                        aria-label="Close filters"
                    >
                        <FontAwesomeIcon
                            icon={faXmark}
                            className="text-lg"
                        />
                    </button>
                </div>

                {/* Filters */}
                <ProductFilters
                    categories={categories}
                    onApplyFilters={handleApplyFilters}
                />
            </div>
        </div>
    );
};

export default MobileFilterDrawer;
