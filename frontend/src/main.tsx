import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router/dom"

// Local imports
import "./index.css"
import { Toaster } from "sonner"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { router } from "./routes"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors duration={1500} />
    </ThemeProvider>
  </StrictMode>
)
