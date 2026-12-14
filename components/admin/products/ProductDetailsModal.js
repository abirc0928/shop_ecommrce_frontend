
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

const ProductDetailsModal = ({ children }) => {
    const router = useRouter();

    const closeModal = () => {
        router.back();
    };

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                closeModal();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
        <div
            onClick={closeModal}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6"
        >
            <div
                onClick={(event) => event.stopPropagation()}
                className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-gray-50 shadow-2xl"
            >
                {/* Modal Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            Product Details
                        </h2>

                        <p className="mt-0.5 text-xs text-gray-500">
                            Complete product information
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeModal}
                        title="Close Modal"
                        aria-label="Close Modal"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-100 hover:text-black"
                    >
                        <FontAwesomeIcon
                            icon={faXmark}
                            style={{
                                width: "16px",
                                height: "16px",
                            }}
                        />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="overflow-y-auto p-4 sm:p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsModal;
