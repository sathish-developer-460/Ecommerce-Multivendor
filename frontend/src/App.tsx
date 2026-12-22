import './App.css';
import { ThemeProvider } from '@emotion/react';
import customeTheme from './Theme/customeTheme';
import { Button } from '@mui/material';
import Navbar from './customer/components/Navbar/Navbar';
import Home from './customer/pages/Home/Home';
import Footer from './customer/components/Footer/Footer';
import Products from './customer/pages/Products/Products';
import { Route, Routes, useNavigate } from 'react-router-dom';

import SellerDashboard from './seller/pages/SellerDashbard/SellerDashboard';
import AdminDashboard from './admin/Pages/Dashboard/Dashboard';
import CustomerRoutes from './Routes/CustomerRoutes';
import SellerAccountVerification from './seller/pages/SellerAccountVerification';
import SellerAccountVerified from './seller/pages/SellerAccountVerified';
import { useAppDispatch, useAppSelector } from './ReduxToolkit/Store';
import { useEffect } from 'react';
import { fetchSellerProfile } from './ReduxToolkit/Seller/sellerSlice';
import BecomeSeller from './customer/pages/BecomeSeller/BecomeSeller';
import AdminAuth from './admin/Pages/Auth/AdminAuth';
import { fetchUserProfile } from './ReduxToolkit/Customer/UserSlice';
import { createHomeCategories, fetchHomePageData } from './ReduxToolkit/Customer/Customer/AsyncThunk';
import { homeCategories } from './data/homeCategories';
import Mobile from './data/Products/mobile';

function App() {
  const dispatch = useAppDispatch()
  const auth = useAppSelector(store => store.auth)
const sellerAuth = useAppSelector(store => store.sellerAuth)
const sellers = useAppSelector(store => store.sellers)
const user = useAppSelector(store => store.user)
  const navigate = useNavigate();

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (!jwt) return;

    dispatch(fetchSellerProfile(jwt))
      .unwrap()
      .catch(() => {
        // not a seller, so load the customer profile instead
        dispatch(fetchUserProfile({ jwt, navigate }));
      });
  }, [auth.jwt, sellerAuth.jwt]);

  useEffect(() => {
    dispatch(createHomeCategories(homeCategories))
    // dispatch(fetchHomePageData())
  }, [dispatch])

  return (
    <ThemeProvider theme={customeTheme}>
      <div className='App' >


        <Routes>
          {sellers.profile && <Route path='/seller/*' element={<SellerDashboard />} />}
          {user.user?.role === "ROLE_ADMIN" && <Route path='/admin/*' element={<AdminDashboard />} />}
          <Route path='/verify-seller/:otp' element={<SellerAccountVerification />} />
          <Route path='/seller-account-verified' element={<SellerAccountVerified />} />
          <Route path='/become-seller' element={<BecomeSeller />} />
          <Route path='/admin-login' element={<AdminAuth />} />

          <Route path='/dummy' element={<Mobile />} />

          <Route path='*' element={<CustomerRoutes />} />

        </Routes>
        {/* <Footer/> */}
      </div>



    </ThemeProvider>
  );
}

export default App;
