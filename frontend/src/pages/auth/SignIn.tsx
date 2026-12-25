import { SignInForm } from "@/components/auth/SignInForm"
import React from "react"

const SignIn = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[url('@/assets/images/mobile-background.png')] bg-cover bg-center bg-no-repeat p-8 md:bg-[url('@/assets/images/background.png')]">
      <SignInForm />
    </div>
  )
}

export default SignIn
