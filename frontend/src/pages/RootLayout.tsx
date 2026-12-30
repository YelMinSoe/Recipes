import { Outlet } from "react-router"

// Local imports
import Navbar from "@/components/header/Navbar"
import Footer from "@/components/Footer"
import ProgressBar from "@/components/ProgressBar"
import NavigateLoading from "@/components/NavigateLoading"
const RootLayout = () => {
  return (
    <div className="">
      <ProgressBar />
      <NavigateLoading />
      <Navbar />
      <div className="pt-12">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default RootLayout
