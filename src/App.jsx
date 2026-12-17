import Navbar from "./Pages/Navbar"
import Footer from "./Pages/Footer"
import Home from "./Pages/Home"
import LiveChat from "./Pages/LiveChat"
import Earrings from "./Pages/Earrings"
import ProductDetail from "./Pages/ProductDetail"
import { Routes ,Route} from "react-router-dom"
function App() {

  return (
    <>
     
    <Navbar/>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/earrings" element={<Earrings />} />
        <Route path="/product-details/:id" element={<ProductDetail />} />
      </Routes>
    <Footer/>
    <LiveChat/>
    </>
  )
}

export default App
