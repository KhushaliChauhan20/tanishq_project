import Navbar from "./Pages/Navbar"
import Footer from "./Pages/Footer"
import Home from "./Pages/Home"
import LiveChat from "./Pages/LiveChat"
import Earrings from "./Pages/Earrings"
import ProductDetail from "./Pages/ProductDetail"
import Wishlist from "./Pages/Wishlist"
import { Routes, Route } from "react-router-dom"
import Cart from "./Pages/Cart";
import Profile from './Pages/Profile'
import OfferPopup from "./Pages/OfferPopup";
import Diamonds from "./Pages/Diamonds"
import Tryit from "./Pages/Tryit"
import Checkout from "./Pages/Checkout"
import MyOrders from "./Pages/MyOrders"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CookiePopup from "./Pages/CookiePopup"

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/earrings" element={<Earrings />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/product-details/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/diamonds" element={<Diamonds />} />
        <Route path="/tryit" element={<Tryit />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<MyOrders />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
      <OfferPopup />
      <Footer />
      <LiveChat />
      <CookiePopup />
    </>
  )
}

export default App
