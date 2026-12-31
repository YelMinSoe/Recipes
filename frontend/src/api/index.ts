import axios, { AxiosError } from "axios"

export { AxiosError }
export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = `/signin?redirect=${encodeURIComponent(window.location.pathname)}`
    }
    return Promise.reject(error)
  }
)
