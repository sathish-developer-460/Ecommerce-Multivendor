import './App.css';
import { ThemeProvider } from '@emotion/react';
import customeTheme from './Theme/customeTheme';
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
import { getWishlistByUserId } from './ReduxToolkit/Customer/WishlistSlice';
import { createHomeCategories } from './ReduxToolkit/Customer/Customer/AsyncThunk';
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
        // not a seller, so this is a customer or admin
        dispatch(fetchUserProfile({ jwt, navigate }))
          .unwrap()
          .then(() => dispatch(getWishlistByUserId()))
          .catch(() => { });
      });
  }, [auth.jwt, sellerAuth.jwt]);

  useEffect(() => {
    dispatch(createHomeCategories(homeCategories))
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
      </div>
    </ThemeProvider>
  );
}

export default App;