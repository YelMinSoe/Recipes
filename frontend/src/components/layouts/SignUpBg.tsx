import React from "react"
import { Outlet } from "react-router"

const SignUpBg = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[url('@/assets/images/mobile-background.png')] bg-cover bg-center bg-no-repeat p-8 md:bg-[url('@/assets/images/background.png')]">
      <Outlet />
    </div>
  )
}
export default SignUpBg
