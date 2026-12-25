import { useNavigate, useParams } from "react-router-dom";

const SimilarProductCard = ({ product }: { product: any }) => {
    const navigate = useNavigate();
    const { categoryId } = useParams();

    const openProduct = () => {
        navigate(`/product-details/${categoryId}/${encodeURIComponent(product.title)}/${product.id}`);
        window.scrollTo(0, 0);
    };

    return (
        <div onClick={openProduct} className="group px-4 relative cursor-pointer">
            <div className="card">
                <img className="card-media object-top" src={product.images?.[0]} alt={product.title} />
            </div>
            <div className="details pt-3 space-y-1 group-hover-effect rounded-md">
                <div className="name">
                    <h1>{product.seller?.businessDetails?.businessName}</h1>
                    <p>{product.title}</p>
                </div>
                <div className="price flex items-center gap-3">
                    <span className="font-sans text-gray-800">₹{product.sellingPrice}</span>
                    <span className="line-through text-gray-400">₹{product.mrpPrice}</span>
                    <span className="text-primary-color font-semibold">{product.discountPercent}%</span>
                </div>
            </div>
        </div>
    );
};

export default SimilarProductCard;