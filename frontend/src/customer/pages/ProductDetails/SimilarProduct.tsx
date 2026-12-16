import React from "react";
import SimilarProductCard from "../SimilarProduct/SimilarProductCard";
const SimilarProduct = () => {
    return (
        <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-Cols-1 justify-between gap-4 gap-y-8">
            {[1, 1, 1, 1, 1, 1, 1].map((item) => <SimilarProductCard />)}


            <p>SimilarProduct</p>
        </div>
    )
}
export default SimilarProduct;