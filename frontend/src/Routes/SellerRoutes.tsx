import { Routes, Route } from "react-router-dom"
import Products from "../customer/pages/Products/Products"
import { Inventory } from "@mui/icons-material"
import Profile from "../customer/pages/Account/Profile"
import AddProduct from "../seller/pages/Products/AddProductForm"
import Transaction from "../seller/pages/Payment/TransactionTable"
import Payment from "../seller/pages/Payment/Payment"
import Orders from "../seller/pages/Orders/Orders"
import Dashboard from "../seller/pages/SellerDashbard/Dashboard";
const SellerRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/orders" element={<Orders />} />
                {/* <Route path="/invetory" element={<Invetory />} /> */}
                <Route path="/account" element={<Profile />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/transaction" element={<Transaction />} />
            </Routes>
        </div>
    )
}

export default SellerRoutes;