import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router/dom"
import { QueryClientProvider } from "@tanstack/react-query"

// Local imports
import "./index.css"
import { Toaster } from "sonner"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { router } from "./routes"
import { queryClient } from "./api/query"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RouterProvider router={router} />
        <Toaster position="top-center" richColors duration={1500} />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>
)
