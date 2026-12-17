import React from "react";
import from "./ShopByCategory.css"
import { ShopByCategoryCard } from "../../index"
const ShopByCategoryCard = () => {
    return (
        <div className="flex gap-3 flex-col justify-center items-center group cursor-pointer">

            <div className="w-[150px] h-[150px] rounded-full bg-primary-color">
                <img src="" alt="" className="group-hover:scale-95 transition-transform transform-duration-700 object-cover object-top h-full w-full" />
            </div>
            <h1>Kitchen & Table</h1>
        </div>
    )
}
export default ShopByCategoryCard;