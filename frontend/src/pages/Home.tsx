import { api } from "@/api"
import PasswordInput from "@/components/auth/PasswordInput"
import { redirect } from "react-router"

const Home = () => {
  return (
    <div>
      <PasswordInput />
    </div>
  )
}

export const homeLoader = async () => {
  const response = await api.get("/api/users/recipes")
  if (response.status === 401) {
    return redirect("/signin")
  }
}

export default Home
