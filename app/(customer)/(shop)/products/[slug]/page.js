
import ProductDetails from "@/components/customer/storefront/product-details/ProductDetails";

const ProductDetailsPage = ({ params }) => {
    const { slug } = params;

    return (
        <main className="min-h-screen bg-white">
            <ProductDetails slug={slug} />
        </main>
    );
};

export default ProductDetailsPage;
