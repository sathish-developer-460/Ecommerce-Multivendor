import React from "react";
import { Divider } from "@mui/material";
import { Route, useLocation, useNavigate, Routes } from "react-router-dom";
import { Orders } from "./index";
import OrderDetails from "./OrderDetails";
import Addresses from "./Adresses";
import UserDetails from "./UserDetails";
const menu = [
    { name: "orders", path: "/account/orders" },
    { name: "profile", path: "/account/profile" },
    { name: "Saved Cards", path: "/account/saved-card" },
    { name: "Addresses", path: "/account/addresses" },
    { name: "Logout", path: "/" }
]
const Account = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const handleClick = (item: any) => navigate(item.path);
    return (
        <div className="px-5 lg:px-52 min-h-screen mt-10">
            <div>
                <h1 className="text-xl font-bold pb-5">Zosh</h1>
            </div>
            <Divider />
            <div className="grid grid-cols-1 lg:grid-cols-3 lg:min-h-[78vh]">
                <section className="col-span lg:border-r lg:pr-5 py-5 h-full">
                    {
                        menu.map((item) => (
                            <div onClick={() => handleClick(item)} key={item.name}
                                className={`${item.path === location.pathname ? "bg-primary-color text-white" : ""} 
                                py-3 cursor-pointer hover:text-white hover:bg-primary-color px-5 rounded-md border-b`}>
                                <p> {item.name}</p>
                            </div>
                        ))
                    }
                </section>
                <section className="right lg:col-span-2 lg:pl-5 py-5">
                    <Routes>
                        <Route path="/" element={<UserDetails />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/order/:orderId/:orderItemId" element={<OrderDetails />} />
                        <Route path="/addresses" element={<Addresses />} />

                    </Routes>
                    {/* <Orders /> */}
                    <OrderDetails />
                    <Addresses />
                </section>
            </div>
        </div>
    )
}
export default Account;