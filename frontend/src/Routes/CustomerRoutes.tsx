import { Route, Routes } from "react-router-dom";
import Navbar from "../customer/components/Navbar/Navbar";
import Home from "../customer/pages/Home/Home";
import Products from "../customer/pages/Products/Products";
import ProductDetails from "../customer/pages/ProductDetails/ProductDetails";
import Cart from "../customer/pages/Cart/Cart";
import AddressPage from "../customer/pages/Checkout/AddressPage";
import Profile from "../customer/pages/Account/Profile";
import Wishlist from "../customer/pages/Wishlist/Wishlist";
import Auth from "../customer/pages/Auth/Auth";

const CustomerRoutes = () => (
  <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/products/:categoryId" element={<Products />} />
      <Route path="/product-details/:categoryId/:name/:productId" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<AddressPage />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/account/*" element={<Profile />} />
    </Routes>
  </>
);

export default CustomerRoutes;
