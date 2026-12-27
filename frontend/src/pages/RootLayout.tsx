import { Outlet } from "react-router"

// Local imports
import Navbar from "@/components/header/Navbar"
import Footer from "@/components/Footer"
const RootLayout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

export default RootLayout
