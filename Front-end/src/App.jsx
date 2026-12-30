import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme/theme';

      {/* الصفحة الرئيسية */}
      
import MainLayout from './pages/Home/components/MainLayout';

import HomePage from './pages/Home/L_GlowHome/L_GlowPage'; 
import MakeupPage from './pages/Home/Makeup/MakeupPage'; 
import SkincarePage from './pages/Home/Skincare/skincarePage'; 
import BestsellersPage from './pages/Home/Bestsellers/bestsellersPage'; 
 
// admin folder
import ProtectedAdminRoute from "./pages/admin/adminLayout/ProtectedAdminRoute";
import AdminLayout from "./pages/admin/adminLayout/AdminLayout";
import AdminDashboard from "./pages/admin/adminDashboard/adminDashboard";
import AdminProducts from "./pages/admin/adminProducts/AdminProducts";

// user folder
import UserLayout from "./pages/user/userLayout/userLayout";

import UserDashboard from "./pages/user/userDashboard/userDashboard";


// folder ProductDetails
import ProductDetails from './pages/productDetails/productDetails';
// cart 
import { CartProvider } from './pages/cart/cartContext';
import CartDrawer from './pages/cart/CartDrawer';







function App() {


    const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };


  return (

    <ThemeProvider theme={theme}>

    <CssBaseline />

    <CartProvider>


    <BrowserRouter>
    
     {/* درج السلة الجانبي يعمل فوق كل الصفحات */}
     <CartDrawer />
       <Routes>
        {/* الصفحة الرئيسية */}
         <Route element={<MainLayout  user={user}
                onLogout={handleLogout}
                onLoginSuccess={handleLoginSuccess} 
                />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/skincare" element={<SkincarePage />} />
            <Route path="/makeup" element={<MakeupPage />} />
            <Route path="/bestsellers" element={<BestsellersPage />} />
             <Route path="/product/:id" element={<ProductDetails />} />
          </Route>

            {/* admin folder */}
   <Route path="/adminlayout" element={    <ProtectedAdminRoute>
      <AdminLayout />
    </ProtectedAdminRoute>
}>
              <Route index element={<AdminDashboard />} />
              <Route path="adminDashboard" element={<AdminDashboard />} />
              <Route path="adminProduct" element={<AdminProducts/>} />

            </Route>



    {/* user folder */}
   <Route path="/userlayout" element={<UserLayout />}>
              <Route index element={<UserDashboard />} />
              <Route path="userDashboard" element={<UserDashboard />} />
             
            </Route>






      </Routes>

    </BrowserRouter>
    </CartProvider>


   </ThemeProvider>
  );
}
export default App; 