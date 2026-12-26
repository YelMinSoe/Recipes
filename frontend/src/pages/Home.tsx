import { redirect } from "react-router"

// Local imports
import { api } from "@/api"

const Home = () => {
  return <div></div>
}

export const homeLoader = async () => {
  const response = await api.get("/api/users/recipes")
  if (response.status === 401) {
    return redirect("/signin")
  }
}

export default Home
