import { useParams } from "react-router-dom";
import SimilarProductCard from "./SimilarProductCard";
import { useAppSelector } from "../../../ReduxToolkit/Store";

const SimilarProduct = () => {
    const { products } = useAppSelector(store => store.products);
    const { productId } = useParams();

    return (
        <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 gap-y-8">
            {products
                ?.filter((item: any) => item.id !== Number(productId))
                .map((item: any) => (
                    <SimilarProductCard key={item.id} product={item} />
                ))}
        </div>
    );
};

export default SimilarProduct;