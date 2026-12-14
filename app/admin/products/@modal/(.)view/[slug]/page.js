
import { notFound, redirect } from "next/navigation";
import { serverApi } from "@/lib/server-api";
import ProductDetailsContent from "@/components/admin/products/ProductDetailsContent";
import ProductDetailsModal from "@/components/admin/products/ProductDetailsModal";

const InterceptedProductDetails = async ({ params }) => {
    const { slug } = params;

    let product;

    try {
        const result = await serverApi(
            `/admin/products/${encodeURIComponent(slug)}`
        );

        product = result.data;
    } catch (error) {
        if (error.status === 404) notFound();
        throw error;
    }

    if (!product) notFound();

    return (
        <ProductDetailsModal>
            <ProductDetailsContent product={product} isModal={true} />
        </ProductDetailsModal>
    );
};

export default InterceptedProductDetails;

