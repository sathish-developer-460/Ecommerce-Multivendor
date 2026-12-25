import { Routes, Route } from "react-router-dom"
import Profile from "../seller/pages/Account/Profile"
import AddProduct from "../seller/pages/Products/AddProductForm"
import ProductTable from "../seller/pages/Products/ProductTable"
import UpdateProductForm from "../seller/pages/Products/UpdateProductForm"
import Transaction from "../seller/pages/Payment/TransactionTable"
import Payment from "../seller/pages/Payment/Payment"
import Orders from "../seller/pages/Orders/Orders"
import Dashboard from "../seller/pages/SellerDashbard/Dashboard";

const SellerRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<ProductTable />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/update-product/:productId" element={<UpdateProductForm />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/account" element={<Profile />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/transaction" element={<Transaction />} />
            </Routes>
        </div>
    )
}

export default SellerRoutes;