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

import ResetPassword, { resetPasswordLoader } from "./pages/auth/ResetPassword"
import OtpforgetPassword from "@/pages/auth/OtpForgetPassword"
import RootLayout from "./pages/RootLayout"
import Recipes from "./pages/posts/Recipes"
import { recipeLoader } from "./components/recipes/postCard"
import PostRootLayout from "./pages/posts/PostRootLayout"
import RecipeDetails, { recipeDetailLoader } from "./pages/posts/recipeDetails"
import { addToSaveAction } from "./components/recipes/AddToSave"
import { addToLikeAction } from "./components/recipes/AddToLike"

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
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,

        loader: homeLoader,
      },
      {
        path: "recipes",
        Component: PostRootLayout,
        children: [
          {
            index: true,
            Component: Recipes,
            loader: recipeLoader,
          },
          {
            path: ":postId",
            Component: RecipeDetails,
            loader: recipeDetailLoader,
            children: [
              { path: "save", action: addToSaveAction },
              { path: "like", action: addToLikeAction },
            ],
          },
        ],
      },
    ],
  },
])
