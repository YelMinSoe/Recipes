import { Outlet } from "react-router"

// Local imports
import Navbar from "@/components/header/Navbar"
import Footer from "@/components/Footer"
const RootLayout = () => {
  return (
    <div className="">
      <Navbar />
      <div className="pt-12">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default RootLayout
