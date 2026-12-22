const SimilarProductCard = ({ product }: { product: any }) => {
    return (
        <div className="group px-4 relative">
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
                    <span className="thin-line-through text-gray-400">₹{product.mrpPrice}</span>
                    <span className="text-primary-color font-semibold">{product.discountPercent}%</span>
                </div>
            </div>
        </div>
    );
};

export default SimilarProductCard;