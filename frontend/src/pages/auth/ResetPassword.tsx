import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm"
import { useAuthStore } from "@/store/authStore"
import { redirect } from "react-router"

const ResetPassword = () => {
  return <ResetPasswordForm />
}

export const resetPasswordLoader = () => {
  const useAuth = useAuthStore.getState()

  if (useAuth.status !== "resetPassword") {
    return redirect("/forget-password")
  }
  return null
}

export default ResetPassword
