import { useMutation } from "@tanstack/react-query"
import { Icons } from "../icons/icon"
import { Button } from "../ui/button"
import { api, AxiosError } from "@/api"
import { queryClient } from "@/api/query"
import { toast } from "sonner"

const AddToLike = ({
  isLiked,
  postId,
  totalLikeCount,
}: {
  isLiked: boolean
  postId: string
  totalLikeCount: number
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
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["postDetail", postId],
      })
      await queryClient.invalidateQueries({
        queryKey: ["recipes", "infinite"],
      })
    },
  })

  //   optimistic update ui
  const like = isPending ? variables : isLiked
  const delta = like === isLiked ? 0 : like ? 1 : -1
  const count = Math.max(0, totalLikeCount + delta)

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
      {count > 0 && <span>{count}</span>}
    </Button>
  )
}

export default AddToLike
