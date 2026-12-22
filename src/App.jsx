import Navbar from "./Pages/Navbar"
import Footer from "./Pages/Footer"
import Home from "./Pages/Home"
import LiveChat from "./Pages/LiveChat"
import Earrings from "./Pages/Earrings"
import ProductDetail from "./Pages/ProductDetail"
import Wishlist from "./Pages/Wishlist"
import { Routes, Route } from "react-router-dom"
import Cart from "./Pages/Cart";
import OfferPopup from "./Pages/OfferPopup";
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
      </Routes>
      <OfferPopup />
      <Footer />
      <LiveChat />
    </>
  )
}

export default App
