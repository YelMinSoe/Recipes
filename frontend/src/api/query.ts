import {
  QueryCache,
  QueryClient,
  type QueryFunctionContext,
} from "@tanstack/react-query"

// Local imports
import { api } from "."
import { AxiosError } from "axios"
import { toast } from "sonner"

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message || "Something went wrong.")
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
    },
  },
})

// recipe query
export const recipeQuery = (query?: string) => {
  return {
    queryKey: ["recipes"],
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const response = await api.get(`/api/users/recipes?${query}`, {
        signal,
      })
      return response.data
    },
  }
}
