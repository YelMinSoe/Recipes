import {
  infiniteQueryOptions,
  QueryCache,
  QueryClient,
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
    queryKey: ["recipes", query],
    queryFn: async () => {
      const response = await api.get(`/api/users/recipes${query}`)
      return response.data
    },
  }
}

// recipe list query
export const recipeInfiniteQuery = (params: {
  limit?: number
  searchQuery?: string
}) => {
  return infiniteQueryOptions({
    queryKey: ["recipes", "infinite", params],
    queryFn: async ({ pageParam }) => {
      const response = await api.get("/api/users/recipes", {
        params: { ...params, cursor: pageParam },
      })
      return response.data
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.newCursor ?? undefined,
  })
}

// Fetch one recipe
export const oneRecipeQuery = (postId: string) => {
  return {
    queryKey: ["postDetail", postId],
    queryFn: async () => {
      const post = await api.get(`/api/users/recipes/${postId}`)
      if (!post) {
        throw new Response("", {
          status: 404,
          statusText: "Post not Found!",
        })
      }
      return post.data
    },
  }
}
// total likes
export const totalLikeInOnePost = (postId: string) => {
  return {
    queryKey: ["recipes", "totalLike", postId],
    queryFn: async () => {
      const response = await api.post("/api/users/post-like/total-like", {
        postId,
      })
      return response.data
    },
  }
}
