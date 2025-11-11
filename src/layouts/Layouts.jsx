// src/layouts/Layout/Layout.jsx

import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

function Layout({ products, carts , setToken }) { // 👈 รับ props
  
  return (
    <div>
      <Header />
      <Navbar products={products} carts={carts} setToken={setToken}/>
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout