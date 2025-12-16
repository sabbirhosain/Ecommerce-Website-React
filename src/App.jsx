import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import { Route, Routes } from "react-router-dom"
import Home_Page from "./Pages/Home_Page/Home_Page"
import Login_Page from "./Pages/Auth_Page/Login_Page"
import Register_Page from "./Pages/Auth_Page/Register_Page"
import Product_Page from "./Pages/Products_Page/Product_Page"
import Categories_Page from "./Pages/Categories_Page/Categories_Page"
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home_Page />} />
        <Route path="/products" element={<Product_Page />} />
        <Route path="/categories" element={<Categories_Page />} />
        <Route path="/login" element={<Login_Page />} />
        <Route path="/register" element={<Register_Page />} />
      </Routes>
    </>
  )
}

export default App
