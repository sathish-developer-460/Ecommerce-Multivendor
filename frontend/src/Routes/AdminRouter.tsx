import Recat from "react";
import { Routes, Route } from "react-router-dom"
import SellersTable from "../admin/Pages/Sellers/SellersTable"
import Coupon from "../admin/Pages/Coupon/Coupon";
import AddNewCouponForm from "../admin/Pages/Coupon/CreateCouponForm";
import GridTable from "../admin/Pages/HomePage/GridTable"
import ElectronicsTable from "../admin/Pages/HomePage/ElectronicTable";
import ShopByCategoryTable from "../admin/Pages/HomePage/ShopByCategoryTable";
import { Deals } from "../customer/pages";
const AdminRoutes=()=>{
    return (
        <Routes>
            <Route path="/" element={<SellersTable/>}/>
            <Route path="/coupon" element={<Coupon/>}/>
            <Route path="/add-coupon" element={<AddNewCouponForm/>}/>
            <Route path="/home-grid" element={<GridTable/>} />
            <Route path="/electronics-category" element={<ElectronicsTable/>}/>
            <Route path="/shop-by-category" element={<ShopByCategoryTable/>}/>
            <Route path="/deals" element={<Deals/>}/>
        </Routes>
    )
}
export default AdminRoutes;