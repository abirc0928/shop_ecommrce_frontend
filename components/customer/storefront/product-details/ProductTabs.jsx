
"use client";

import { useState } from "react";

const ProductTabs = ({ product }) => {
    const [activeTab, setActiveTab] = useState("details");

    const tabs = [
        { id: "details", label: "Product Details" },
        { id: "reviews", label: "Rating & Reviews" },
        { id: "faqs", label: "FAQs" },
    ];

    return (
        <section className="mt-16">

            {/* Tab Navigation */}
            <div className="grid grid-cols-3 border-b border-gray-200">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`border-b-2 px-2 py-4 text-sm font-medium transition sm:text-base ${
                            activeTab === tab.id
                                ? "border-black text-black"
                                : "border-transparent text-gray-500 hover:text-black"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="py-8">

                {activeTab === "details" && (
                    <div>
                        <h2 className="mb-4 text-xl font-bold">
                            Product Details
                        </h2>

                        <p className="whitespace-pre-line leading-7 text-gray-600">
                            {product.description ||
                                "No additional product details available."}
                        </p>
                    </div>
                )}

                {activeTab === "reviews" && (
                    <div>
                        <h2 className="mb-4 text-xl font-bold">
                            Rating & Reviews
                        </h2>

                        <p className="text-gray-500">
                            Customer reviews will be displayed here.
                        </p>
                    </div>
                )}

                {activeTab === "faqs" && (
                    <div className="space-y-5">
                        <h2 className="text-xl font-bold">
                            Frequently Asked Questions
                        </h2>

                        <div>
                            <h3 className="font-semibold">
                                What is the delivery time?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Delivery time depends on your location.
                                Our team will provide delivery information
                                during checkout.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                Can I return this product?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Please check our return policy for
                                eligibility and return conditions.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                How can I track my order?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                You can track your order from your
                                My Orders section after purchasing.
                            </p>
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
};

export default ProductTabs;
