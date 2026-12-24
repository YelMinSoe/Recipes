import { createBrowserRouter } from "react-router"

// Local imports
import Home, { homeLoader } from "./pages/Home"
import SignUp from "./pages/auth/SignUp"
import SignIn from "./pages/auth/SignIn"
import Otp, { verifyOtpLoader } from "./pages/auth/Otp"
import SignUpBg from "./components/layouts/SignUpBg"

export const router = createBrowserRouter([
  {
    path: "/signup",
    Component: SignUpBg,
    children: [
      {
        index: true,
        Component: SignUp,
      },
      {
        path: "verify-otp",
        Component: Otp,
        loader: verifyOtpLoader,
      },
    ],
  },
  {
    path: "/signin",
    Component: SignIn,
  },
  {
    path: "/",
    Component: Home,
    loader: homeLoader,
  },
])
