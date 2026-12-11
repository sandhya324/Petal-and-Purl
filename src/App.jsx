import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";
import { AuthProvider } from "./Context/AuthContext";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Login from "./components/Login/Login";
import ScrollTop from "./components/ScrollTop/ScrollTop";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Cart from "./pages/Cart/Cart";
import CartButton from "./components/CartButton/CartButton";

import Home from "./pages/Home/Home";
import Collections from "./pages/Collections/Collections";
import OurStory from "./pages/OurStory/OurStory";
import Reviews from "./pages/Reviews/Reviews";
import Contact from "./pages/Contact/Contact";
import Profile from "./pages/Profile/Profile";

import ProductTest from "./ProductTest";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import UserDashboard from "./pages/UserDashboard/UserDashboard";
import Checkout from "./components/checkout/Checkout.jsx";
import ShippingAddress from "./components/checkout/ShippingAddress.jsx";


import OrderConfirmation from "./pages/OrderConfirmation/OrderConfirmation.jsx";
import OrderTracking from "./pages/OrderTracking/OrderTracking.jsx";
import MyOrders from "./pages/MyOrders/MyOrders.jsx";
import Wishlist from "./pages/Wishlist/Wishlist.jsx"


const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [loginState, setLoginState] = useState("login");

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <div>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <AuthProvider>
              <Navbar
                setShowLogin={setShowLogin}
                setLoginState={setLoginState}
                user={user}
                setUser={setUser}
              />

              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/ourstory" element={<OurStory />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />

                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/shipping-address" element={<ShippingAddress />} />

                <Route
                  path="/my-orders"
                  element={
                    <ProtectedRoute>
                      <MyOrders />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/wishlist"
                  element={
                    <ProtectedRoute>
                      <Wishlist />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/order-confirmation"
                  element={<OrderConfirmation />}
                />

                <Route 
                  path="/order-tracking/:orderId"
                  element={<OrderTracking />}
                />

                {/* Temporary backend connection test */}
                <Route path="/test-api" element={<ProductTest />} />

                <Route
                  path="/user-dashboard"
                  element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* <Route path="/my-orders"
              element={<ProtectedRoute><MyOrders /></ProtectedRoute>}
               /> */}
              </Routes>

              <Footer />
              <CartButton />
              <ScrollTop />

              {showLogin && (
                <Login
                  setShowLogin={setShowLogin}
                  currState={loginState}
                  setLoginState={setLoginState}
                  setUser={setUser}
                />
              )}
            </AuthProvider>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </div>
  );
};

export default App;
