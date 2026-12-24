import { create } from "zustand"
import { immer } from "zustand/middleware/immer"
import { persist, createJSONStorage } from "zustand/middleware"

export type Status = "verifyOtp" | "none"
type State = {
  email: string | null
  status: Status
}
type Action = {
  setEmailAndStatus: (email: string, status: Status) => void
  clearEmail: () => void
}
const initialState: State = {
  email: null,
  status: "none",
}

export const useAuthStore = create<State & Action>()(
  persist(
    immer((set) => ({
      ...initialState,
      setEmailAndStatus: (email, status) =>
        set((state) => {
          state.email = email
          state.status = status
        }),
      clearEmail: () => set(initialState),
    })),
    { name: "auth", storage: createJSONStorage(() => sessionStorage) }
  )
)
