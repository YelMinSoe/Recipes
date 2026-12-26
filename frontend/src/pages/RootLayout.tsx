import { Outlet } from "react-router"

// Local imports
import Navbar from "@/components/header/Navbar"
const RootLayout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default RootLayout
