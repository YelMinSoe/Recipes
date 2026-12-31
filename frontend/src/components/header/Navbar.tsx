import { authClient } from "@/lib/auth-client"
import MainNav from "./MainNav"
import MobileNav from "./MobileNav"
import UserControl from "./UserControl"
import { toast } from "sonner"
import { useNavigate } from "react-router"
import { AxiosError } from "axios"
import ProgressBar from "../ProgressBar"
import { queryClient } from "@/api/query"

const Navbar = () => {
  const navigate = useNavigate()
  const signOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Signed out successfully")
            queryClient.clear()
            navigate("/signin", { replace: true })
          },
          onError: (context) => {
            toast.error(
              context.error.message || "Unable to sign out. Please try again."
            )
          },
        },
      })
    } catch (error) {
      if (error instanceof AxiosError) {
        return toast.error(error.response?.data.message || "Sign out failed!")
      }
      return toast.error("Something went wrong when sign out.")
    }
  }
  return (
    <header className="fixed z-50 flex h-15 w-full items-center justify-between rounded-br-xl rounded-bl-xl border-b bg-background p-4 shadow-md md:rounded-br-none md:rounded-bl-none">
      <ProgressBar />
      <MainNav />
      <MobileNav onSignOut={signOut} />
      <UserControl onSignOut={signOut} />
    </header>
  )
}

export default Navbar
