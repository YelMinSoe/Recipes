import { OtpForm } from "@/components/auth/OtpForm"
import { useAuthStore } from "@/store/authStore"
import { redirect } from "react-router"

const Otp = () => {
  return <OtpForm />
}

// loader
export const verifyOtpLoader = () => {
  const { status } = useAuthStore.getState()

  if (status !== "verifyOtp") {
    return redirect("/signup")
  }
  return null
}

export default Otp
