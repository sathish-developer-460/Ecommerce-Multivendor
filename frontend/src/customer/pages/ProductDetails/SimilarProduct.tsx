import SimilarProductCard from "./SimilarProductCard";
import { useAppSelector } from "../../../ReduxToolkit/Store";
import type { ComponentType } from "react";

const SimilarProduct = () => {
    const products = useAppSelector(store => store.products);

    return (
        <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 gap-y-8">
            {products.products?.map((item) => {
                const ProductCard = SimilarProductCard as ComponentType<{ product: typeof item }>;
                return <ProductCard key={item.id} product={item} />;
            })}
        </div>
    );
};

export default SimilarProduct;