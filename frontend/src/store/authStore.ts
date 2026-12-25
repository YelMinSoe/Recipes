import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import { persist, createJSONStorage } from "zustand/middleware"

export type Status = "verifyOtp" | "none" | "resetPassword"
type State = {
  email: string | null
  status: Status
  otp?: string | null
}
type Action = {
  setAuth: (email: string, status: Status, otp?: string) => void
  clearAuth: () => void
}
const initialState: State = {
  email: null,
  status: "none",
  otp: null,
}

export const useAuthStore = create<State & Action>()(
  persist(
    immer((set) => ({
      ...initialState,
      setAuth: (email, status, otp) =>
        set((state) => {
          state.email = email
          state.status = status
          state.otp = otp
        }),
      clearAuth: () => set(initialState),
    })),
    { name: "auth", storage: createJSONStorage(() => sessionStorage) }
  )
)
