import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm"

import { useAuthStore } from "@/store/authStore"
import { redirect } from "react-router"

const forgetPassword = () => {
  return <ForgetPasswordForm />
}

export const forgetPasswordOtpLoader = () => {
  const { status } = useAuthStore.getState()

  if (status !== "verifyOtp") {
    return redirect("/forget-password")
  }
  return null
}

export default forgetPassword
