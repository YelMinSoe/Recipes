import { createBrowserRouter } from "react-router"

// Local imports
import Home, { homeLoader } from "./pages/Home"
import SignUp from "./pages/auth/SignUp"
import SignIn from "./pages/auth/SignIn"
import Otp, { verifyOtpLoader } from "./pages/auth/Otp"
import SignUpBg from "./components/layouts/SignUpBg"
import forgetPassword, {
  forgetPasswordOtpLoader,
} from "./pages/auth/forgetPassword"
import OtpforgetPassword from "./pages/auth/OtpForgetPassword"
import ResetPassword, { resetPasswordLoader } from "./pages/auth/ResetPassword"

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
  {
    path: "/forget-password",
    Component: SignUpBg,
    children: [
      { index: true, Component: forgetPassword },
      {
        path: "verify-otp",
        Component: OtpforgetPassword,
        loader: forgetPasswordOtpLoader,
      },
      {
        path: "reset-password",
        Component: ResetPassword,
        loader: resetPasswordLoader,
      },
    ],
  },
])
