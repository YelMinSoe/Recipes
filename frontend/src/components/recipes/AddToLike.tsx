import { useMutation } from "@tanstack/react-query"
import { Icons } from "../icons/icon"
import { Button } from "../ui/button"
import { api, AxiosError } from "@/api"
import { queryClient } from "@/api/query"
import { toast } from "sonner"

const AddToLike = ({
  isLiked,
  postId,
}: {
  isLiked: boolean
  postId: string
}) => {
  const { mutate, isPending, variables } = useMutation({
    mutationFn: async (shouldLike: boolean) => {
      if (shouldLike) {
        await api.post("/api/users/post-like/like", { postId })
      } else {
        await api.delete("/api/users/post-like/unlike", { data: { postId } })
      }
      return shouldLike
    },
    onError: (error) => {
      toast.error(
        error instanceof AxiosError
          ? error.response?.data?.message || "Action failed"
          : "Something went wrong"
      )
    },
    onSuccess: (shouldLike) => {
      toast.success(
        shouldLike
          ? "Recipe liked successfully!"
          : "Recipe unliked successfully!"
      )
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["postDetail", postId],
      })
      await queryClient.invalidateQueries({
        queryKey: ["recipes", "infinite"],
      })
    },
  })

  const like = isPending ? variables : isLiked

  return (
    <Button
      variant="outline"
      className="cursor-pointer gap-0.5 rounded-full border-orange-200 bg-orange-50 px-2 py-1 text-orange-600 transition-all hover:border-orange-300 hover:bg-orange-100 active:scale-95 dark:border-gray-700 dark:bg-gray-800 dark:text-orange-400 dark:hover:border-orange-500/40 dark:hover:bg-gray-700"
      onClick={() => mutate(!like)}
    >
      {like ? (
        <Icons.heart fill="currentColor" className="size-3.5 text-red-500" />
      ) : (
        <Icons.heart className="size-3.5" />
      )}
    </Button>
  )
}

// Action
// export const addToLikeAction = async ({
//   request,
//   params,
// }: ActionFunctionArgs) => {
//   const postId = params.postId
//   if (!postId) {
//     throw new Error("No post id provided")
//   }
//   const formData = await request.formData()
//   const shouldLike = formData.get("isLiked") === "true"
//   try {
//     if (shouldLike) {
//       await api.post("/api/users/post-like/like", { postId })
//     } else {
//       await api.delete("/api/users/post-like/unlike", { data: { postId } })
//     }
//     // clear query caches
//     await queryClient.invalidateQueries({ queryKey: ["postDetail", postId] })
//     await queryClient.invalidateQueries({
//       queryKey: ["recipes", "infinite"],
//     })
//     await queryClient.invalidateQueries({
//       queryKey: ["recipes", "totalLike", postId],
//     })
//     return null
//   } catch (error) {
//     if (error instanceof AxiosError) {
//       console.log(error.response?.data.message)
//       return toast.error(error.response?.data.message || "Action failed")
//     }
//     return toast.error("Something went wrong when add to like or unlike")
//   }
// }

// Loader
// export const addToLikeLoader = async ({ params }: LoaderFunctionArgs) => {
//   const postId = params.postId
//   if (!postId) {
//     throw new Error("No post id provided")
//   }
//   await queryClient.query(totalLikeInOnePost(postId))
// }

export default AddToLike
