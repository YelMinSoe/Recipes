import { useFetcher, type ActionFunctionArgs } from "react-router"
import { Icons } from "../icons/icon"
import { Button } from "../ui/button"
import { api, AxiosError } from "@/api"

import { toast } from "sonner"
import { queryClient } from "@/api/query"

const AddToLike = ({
  isLiked,
  postId,
}: {
  isLiked: boolean
  postId: string
}) => {
  const fetcher = useFetcher({ key: `post:${postId}` })
  const like = fetcher.formData
    ? fetcher.formData.get("isLiked") === "true"
    : isLiked

  return (
    <fetcher.Form method="post" action={`/recipes/${postId}/like`}>
      <Button
        variant="outline"
        type="submit"
        name="isLiked"
        value={like ? "false" : "true"}
        className="cursor-pointer gap-0.5 rounded-full border-orange-200 bg-orange-50 px-2 py-1 text-orange-600 transition-all hover:border-orange-300 hover:bg-orange-100 active:scale-95 dark:border-gray-700 dark:bg-gray-800 dark:text-orange-400 dark:hover:border-orange-500/40 dark:hover:bg-gray-700"
      >
        {like ? (
          <Icons.heart fill="currentColor" className="size-3.5 text-red-500" />
        ) : (
          <Icons.heart className="size-3.5" />
        )}

        <span>1280</span>
      </Button>
    </fetcher.Form>
  )
}

// Action
export const addToLikeAction = async ({
  request,
  params,
}: ActionFunctionArgs) => {
  const postId = params.postId
  if (!postId) {
    throw new Error("No post id provided")
  }
  const formData = await request.formData()
  const shouldLike = formData.get("isLiked") === "true"
  try {
    if (shouldLike) {
      await api.post("/api/users/post-like/like", { postId })
    } else {
      await api.delete("/api/users/post-like/unlike", { data: { postId } })
    }
    // clear query caches
    await queryClient.invalidateQueries({ queryKey: ["postDetail", postId] })
    await queryClient.invalidateQueries({
      queryKey: ["recipes", "infinite"],
    })
    return null
  } catch (error) {
    if (error instanceof AxiosError) {
      console.log(error.response?.data.message)
      return toast.error(error.response?.data.message || "Action failed")
    }
    return toast.error("Something went wrong when add to like or unlike")
  }
}

export default AddToLike
